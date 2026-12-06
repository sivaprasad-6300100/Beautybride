import type { Metadata } from 'next'
import Image from 'next/image'
import { Counter } from '@/components/motion/counter'
import { Reveal, Stagger, StaggerItem } from '@/components/motion/reveal'
import { PageHero } from '@/components/site/page-hero'
import { SectionHeading } from '@/components/site/section-heading'

export const metadata: Metadata = {
  title: 'About Us',
  description: 'The story, philosophy and studio behind Swarna Atelier, Bengaluru’s couture bridal beauty house.',
}

const values = [
  { title: 'Restraint over excess', body: 'We enhance your features rather than mask them. You should recognise yourself in every photograph.' },
  { title: 'Heritage, studied', body: 'Our drapers train in regional traditions so a Coorgi drape or a Nauvari is pleated exactly as it should be.' },
  { title: 'One artist, start to finish', body: 'The artist you meet at consultation is the artist who attends your trial and your wedding morning.' },
]

const stats = [
  { value: 4200, suffix: '+', label: 'Brides styled' },
  { value: 12, suffix: ' yrs', label: 'In Bengaluru' },
  { value: 18, suffix: '', label: 'Regional drapes mastered' },
  { value: 49, suffix: '', label: 'Average rating ×10', display: '4.9' },
]

export default async function AboutPage() {
  await new Promise((r) => setTimeout(r, 2000))
  return (
    <>
      <PageHero
        eyebrow="Our Story"
        title={<>An atelier built on <em className="text-gold">quiet</em> confidence.</>}
        description="Founded in 2014 by bridal artist Meera Raghavan, Swarna Atelier began as a two-chair studio on Lavelle Road. Today we are a team of senior artists who still believe the best bridal look is the one that feels most like you."
        image="/images/studio.png"
        imageAlt="Interior of the Swarna Atelier studio with mirrors and warm lighting"
      />

      <section className="bg-secondary/60 py-20">
        <div className="container-lux grid grid-cols-2 gap-10 md:grid-cols-4">
          {stats.map((s) => (
            <Reveal key={s.label} className="flex flex-col gap-1">
              <p className="font-serif text-5xl text-primary">
                {s.display ?? <Counter value={s.value} />}
                {!s.display && s.suffix}
              </p>
              <p className="text-sm text-muted-foreground">{s.display ? 'Average rating' : s.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container-lux grid gap-14 py-24 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading eyebrow="Philosophy" title="What we believe about bridal beauty." />
        </div>
        <Stagger className="flex flex-col gap-10 lg:col-span-7">
          {values.map((v) => (
            <StaggerItem key={v.title} className="flex flex-col gap-3 border-t pt-8">
              <h3 className="text-3xl text-primary">{v.title}</h3>
              <p className="max-w-xl leading-relaxed text-muted-foreground">{v.body}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <section className="container-lux pb-24">
        <Reveal className="grid gap-4 md:grid-cols-3">
          {['/images/gallery-1.png', '/images/gallery-2.png', '/images/gallery-4.png'].map((src, i) => (
            <div key={src} className={`relative overflow-hidden rounded-3xl ${i === 1 ? 'aspect-[3/4] md:translate-y-10' : 'aspect-[3/4]'}`}>
              <Image src={src} alt="" fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
            </div>
          ))}
        </Reveal>
      </section>
    </>
  )
}
