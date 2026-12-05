import { ArtistsIntro } from '@/components/home/artists-intro'
import { BeforeAfter } from '@/components/home/before-after'
import { FeaturedPackages } from '@/components/home/featured-packages'
import { Hero } from '@/components/home/hero'
import { InstagramGrid } from '@/components/home/instagram-grid'
import { ServiceCards } from '@/components/home/service-cards'
import { SpecialOffers } from '@/components/home/special-offers'
import { Testimonials } from '@/components/home/testimonials'

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServiceCards />
      <FeaturedPackages />
      <BeforeAfter />
      <ArtistsIntro />
      <Testimonials />
      <SpecialOffers />
      <InstagramGrid />
    </>
  )
}
