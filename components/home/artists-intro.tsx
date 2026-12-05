import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Stagger, StaggerItem } from '@/components/motion/reveal'
import { ArtistCard } from '@/components/site/artist-card'
import { SectionHeading } from '@/components/site/section-heading'
import { artists } from '@/lib/mock-data'

export function ArtistsIntro() {
  return (
    <section className="container-lux py-20 md:py-28" aria-labelledby="artists-title">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHeading
          eyebrow="The Artists"
          title={<span id="artists-title">Hands you can trust with your day.</span>}
          description="A small, senior team. Every bride is attended by the artist she meets at consultation, never a stand-in."
        />
        <Link href="/artists" className="group inline-flex items-center gap-2 text-sm font-medium text-primary">
          Meet the team
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
        </Link>
      </div>
      <Stagger className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
        {artists.map((a) => (
          <StaggerItem key={a.id}>
            <ArtistCard artist={a} />
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  )
}
