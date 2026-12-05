import type { Metadata } from 'next'
import { Stagger, StaggerItem } from '@/components/motion/reveal'
import { ArtistCard } from '@/components/site/artist-card'
import { PageHero } from '@/components/site/page-hero'
import { artists } from '@/lib/mock-data'

export const metadata: Metadata = {
  title: 'Our Artists',
  description: 'Meet the senior makeup artists, hairstylists and saree drapers of Swarna Atelier.',
}

export default function ArtistsPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Artists"
        title={<>Masters of a <em className="text-gold">single</em> craft.</>}
        description="Every artist at Swarna Atelier has at least eight years of bridal experience and specialises in one discipline."
      />
      <section className="container-lux pb-24">
        <Stagger className="grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
          {artists.map((a) => (
            <StaggerItem key={a.id}>
              <ArtistCard artist={a} detailed />
            </StaggerItem>
          ))}
        </Stagger>
      </section>
    </>
  )
}
