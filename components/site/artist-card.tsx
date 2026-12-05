import Image from 'next/image'
import { Star } from 'lucide-react'
import type { Artist } from '@/lib/types'

export function ArtistCard({ artist, detailed = false }: { artist: Artist; detailed?: boolean }) {
  return (
    <article className="group flex flex-col gap-5">
      <div className="relative aspect-[3/4] overflow-hidden rounded-3xl bg-secondary">
        <Image
          src={artist.image}
          alt={`Portrait of ${artist.name}, ${artist.role}`}
          fill
          sizes="(min-width: 768px) 33vw, 100vw"
          className="object-cover transition-transform duration-[1.2s] group-hover:scale-105"
        />
        <div className="absolute inset-x-4 bottom-4 flex items-center justify-between rounded-2xl bg-card/90 px-4 py-3 text-sm backdrop-blur">
          <span className="flex items-center gap-1 font-medium">
            <Star className="size-3.5 fill-gold text-gold" aria-hidden /> {artist.rating.toFixed(1)}
          </span>
          <span className="text-muted-foreground">{artist.bridesStyled.toLocaleString('en-IN')}+ brides</span>
        </div>
      </div>
      <div className="flex flex-col gap-1">
        <h3 className="text-2xl text-primary">{artist.name}</h3>
        <p className="text-sm text-gold">{`${artist.role} · ${artist.experience}`}</p>
        {detailed && <p className="mt-2 leading-relaxed text-muted-foreground">{artist.bio}</p>}
      </div>
    </article>
  )
}
