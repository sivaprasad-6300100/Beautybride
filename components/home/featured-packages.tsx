import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Stagger, StaggerItem } from '@/components/motion/reveal'
import { PackageCard } from '@/components/site/package-card'
import { SectionHeading } from '@/components/site/section-heading'
import { packages } from '@/lib/mock-data'

export function FeaturedPackages() {
  return (
    <section className="bg-secondary/60 py-20 md:py-28" aria-labelledby="packages-title">
      <div className="container-lux">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Bridal Packages"
            title={<span id="packages-title">Curated for every celebration.</span>}
            description="Thoughtfully composed packages that bring makeup, hair and draping together under a single lead artist."
          />
          <Link href="/packages" className="group inline-flex items-center gap-2 text-sm font-medium text-primary">
            Compare all packages
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
          </Link>
        </div>
        <Stagger className="mt-14 grid gap-6 lg:grid-cols-3">
          {packages.map((p) => (
            <StaggerItem key={p.id}>
              <PackageCard pkg={p} />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
