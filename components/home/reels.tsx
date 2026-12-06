import { existsSync } from 'node:fs'
import path from 'node:path'
import { SectionHeading } from '@/components/site/section-heading'
import { BRAND } from '@/lib/mock-data'

// Put the video files in public/videos/ and list them here.
// poster is optional: a cover image shown before the video plays.
const REELS = [
  { src: '/videos/reel-1.mp4', title: 'Bridal makeup transformation', poster: undefined as string | undefined },
  { src: '/videos/reel-2.mp4', title: 'Saree draping in minutes', poster: undefined as string | undefined },
  { src: '/videos/reel-3.mp4', title: 'Wedding morning at the studio', poster: undefined as string | undefined },
]

export function Reels() {
  // Show only the videos whose file really exists in public/videos
  const available = REELS.filter((r) => existsSync(path.join(process.cwd(), 'public', r.src)))
  if (available.length === 0) return null

  const instagram = `https://instagram.com/${BRAND.instagram.replace('@', '')}`

  return (
    <section className="container-lux py-20 md:py-28" aria-labelledby="reels-title">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHeading
          eyebrow="Reels"
          title={<span id="reels-title">Watch the artistry</span>}
          description="Short moments from our studio, from the first brush stroke to the final pin."
        />
        <a
          href={instagram}
          target="_blank"
          rel="noreferrer"
          className="text-sm font-medium text-primary underline-offset-4 hover:underline"
        >
          More on Instagram {BRAND.instagram}
        </a>
      </div>

      <div className="mx-auto mt-14 grid max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {available.map((r) => (
          <figure key={r.src} className="flex flex-col gap-3">
            <video
              controls
              playsInline
              preload="metadata"
              poster={r.poster}
              aria-label={r.title}
              className="aspect-[9/16] w-full rounded-3xl bg-secondary object-cover shadow-soft"
            >
              <source src={r.src} type="video/mp4" />
            </video>
            <figcaption className="text-sm text-muted-foreground">{r.title}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}