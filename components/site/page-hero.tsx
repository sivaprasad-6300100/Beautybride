
import Image from 'next/image'

type Props = {
  eyebrow: string
  title: React.ReactNode
  description: string
  image?: string
  imageAlt?: string
}

export function PageHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt = '',
}: Props) {
  return (
    <section className="container-lux grid items-center gap-10 pt-10 pb-16 md:pt-16 lg:grid-cols-12 lg:pb-24">

      <div className="flex flex-col gap-5 lg:col-span-6">
        <p className="eyebrow text-gold">{eyebrow}</p>

        <h1 className="text-5xl leading-tight text-primary md:text-6xl">
          {title}
        </h1>

        <p className="max-w-lg leading-relaxed text-muted-foreground">
          {description}
        </p>
      </div>

      {image && (
        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl lg:col-span-6">
          <Image
            src={image}
            alt={imageAlt}
            fill
            priority
            className="object-cover"
          />
        </div>
      )}

    </section>
  )
}
