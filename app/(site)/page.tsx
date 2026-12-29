import { ArtistsIntro } from '@/components/home/artists-intro'
import { BeforeAfter } from '@/components/home/before-after'
import { FeaturedPackages } from '@/components/home/featured-packages'
import { Hero } from '@/components/home/hero'
import { InstagramGrid } from '@/components/home/instagram-grid'
import { ServiceCards } from '@/components/home/service-cards'
import { SpecialOffers } from '@/components/home/special-offers'
import { Testimonials } from '@/components/home/testimonials'
import { Faq } from '@/components/site/faq'
import { BRAND } from '@/lib/mock-data'
import { Reels } from '@/components/home/reels'
import { HairSpinner } from '@/components/home/hair-spinner'
import { BridalJourney } from '@/components/home/bridal-journey'


const base = (process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000').replace(/\/$/, '')

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BeautySalon',
  name: BRAND.name,
  url: base,
  image: `${base}/images/hero-bride.png`,
  telephone: BRAND.phone,
  email: BRAND.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: BRAND.address,
    addressCountry: 'IN',
  },
  sameAs: [`https://instagram.com/${BRAND.instagram.replace('@', '')}`],
}

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <Hero />
      <HairSpinner />
      <ServiceCards />
      <FeaturedPackages />
      <BridalJourney />
      <BeforeAfter />
      <Reels />
      {/* <ArtistsIntro /> */}
      <Testimonials />
      {/* <SpecialOffers /> */}
      <Faq />
      <InstagramGrid />
    </>
  )
}