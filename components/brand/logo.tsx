import Link from 'next/link'
import { cn } from '@/lib/utils'

// Set in next.config.mjs when the files exist in public/brand/.
const assets = {
  // "dark" tone: dark artwork, for ivory and white backgrounds
  dark: process.env.NEXT_PUBLIC_LOGO_DARK,
  // "light" tone: light artwork, for burgundy backgrounds
  light: process.env.NEXT_PUBLIC_LOGO_LIGHT,
}

export function Logo({ className, tone = 'dark' }: { className?: string; tone?: 'dark' | 'light' }) {
  const src = assets[tone]

  return (
    <Link href="/" className={cn('inline-flex shrink-0 items-center', className)} aria-label="Beautybride home">
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt="Beautybride" className="h-10 w-auto max-w-40 object-contain object-left sm:h-12 sm:max-w-48" />
      ) : (
        <span
          className={cn(
            'font-serif text-2xl leading-none tracking-tight',
            tone === 'dark' ? 'text-primary' : 'text-primary-foreground',
          )}
        >
          Beauty<span className="italic text-gold">bride</span>
        </span>
      )}
    </Link>
  )
}
