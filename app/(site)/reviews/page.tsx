import type { Metadata } from 'next'
import Link from 'next/link'
import { Star } from 'lucide-react'
import { PageHero } from '@/components/site/page-hero'
import { buttonVariants } from '@/components/ui/button'
import { testimonials } from '@/lib/mock-data'
import { cn } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'Bride Reviews',
  description: 'Read what our brides say about their bridal makeup, hairstyling and saree draping experience.',
}

// Replace with your real Google review link
const GOOGLE_REVIEW_URL = 'https://g.page/r/YOUR_GOOGLE_REVIEW_LINK/review'

export default function ReviewsPage() {
  const average = testimonials.reduce((sum, t) => sum + t.rating, 0) / testimonials.length

  return (
    <>
      <PageHero
        eyebrow="Reviews"
        title={<>Loved by our <em className="text-gold">brides</em>.</>}
        description="Honest words from brides and families we have had the joy of dressing."
      />

      <section className="container-lux pb-24">
        <div className="mb-10 flex flex-wrap items-center gap-4">
          <p className="font-serif text-5xl text-primary">{average.toFixed(1)}</p>
          <div>
            <div className="flex gap-1" aria-label={`${average.toFixed(1)} out of 5 stars`}>
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-4 fill-gold text-gold" aria-hidden />
              ))}
            </div>
            <p className="text-sm text-muted-foreground">Based on {testimonials.length} reviews</p>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t) => (
            <figure key={t.id} className="flex flex-col gap-4 rounded-3xl bg-card p-8 shadow-soft">
              <div className="flex gap-1" aria-label={`${t.rating} out of 5 stars`}>
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="size-4 fill-gold text-gold" aria-hidden />
                ))}
              </div>
              <blockquote className="leading-relaxed text-foreground">{`“${t.quote}”`}</blockquote>
              <figcaption className="mt-auto">
                <p className="font-medium text-primary">{t.name}</p>
                <p className="text-sm text-muted-foreground">{t.event}</p>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start gap-3">
          <p className="text-muted-foreground">Had your look done by us? We would love to hear from you.</p>
          <a
            href={GOOGLE_REVIEW_URL}
            target="_blank"
            rel="noreferrer"
            className={cn(buttonVariants(), 'rounded-full px-8')}
          >
            Review us on Google
          </a>
          <Link href="/book" className="text-sm text-primary underline-offset-4 hover:underline">
            Or book your appointment
          </Link>
        </div>
      </section>
    </>
  )
}