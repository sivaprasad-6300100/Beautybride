import type { Metadata } from 'next'
import { GalleryGrid } from '@/components/site/gallery-grid'
import { PageHero } from '@/components/site/page-hero'
import { gallery } from '@/lib/mock-data'

export const metadata: Metadata = {
  title: 'Portfolio',
  description: 'A portfolio of bridal makeup, hairstyling and saree draping by Swarna Atelier.',
}

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title={<>Brides, in their <em className="text-gold">own</em> light.</>}
        description="A selection of recent weddings, receptions and engagements. Tap any image to view it larger."
      />
      <section className="container-lux pb-24">
        <GalleryGrid items={gallery} />
      </section>
    </>
  )
}
