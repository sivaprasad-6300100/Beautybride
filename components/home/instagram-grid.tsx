import Image from 'next/image'
import { Camera as Instagram } from 'lucide-react'
import { Stagger, StaggerItem } from '@/components/motion/reveal'
import { BRAND, gallery } from '@/lib/mock-data'

export function InstagramGrid() {
  const items = gallery.slice(0, 6)
  return (
    <section className="py-20 md:py-28" aria-labelledby="ig-title">
      <div className="container-lux flex flex-col items-center gap-3 text-center">
        <p className="eyebrow text-gold">On Instagram</p>
        <h2 id="ig-title" className="text-4xl text-primary md:text-5xl">
          <a href="https://instagram.com" target="_blank" rel="noreferrer" className="transition-colors hover:text-gold">
            {BRAND.instagram}
          </a>
        </h2>
      </div>
      <Stagger className="mt-12 grid grid-cols-2 gap-2 px-2 md:grid-cols-3 md:gap-3 md:px-3 lg:grid-cols-6">
        {items.map((g) => (
          <StaggerItem key={g.id}>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="group relative block aspect-square overflow-hidden rounded-2xl"
            >
              <Image src={g.image} alt={g.title} fill sizes="(min-width: 1024px) 16vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
              <span className="absolute inset-0 flex items-center justify-center bg-primary/0 transition-colors duration-500 group-hover:bg-primary/50">
                <Instagram className="size-7 text-primary-foreground opacity-0 transition-opacity duration-500 group-hover:opacity-100" aria-hidden />
              </span>
            </a>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  )
}
