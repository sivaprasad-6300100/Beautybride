import Link from 'next/link'
import { cn } from '@/lib/utils'

export function Logo({ className, tone = 'dark' }: { className?: string; tone?: 'dark' | 'light' }) {
  return (
    <Link
      href="/"
      className={cn('group inline-flex flex-col leading-none', className)}
      aria-label="Swarna Atelier home"
    >
      <span
        className={cn(
          'font-serif text-2xl tracking-tight',
          tone === 'dark' ? 'text-primary' : 'text-primary-foreground',
        )}
      >
        Swarna <span className="italic text-gold">Atelier</span>
      </span>
      <span
        className={cn(
          'mt-1 text-[0.6rem] font-medium tracking-[0.36em] uppercase',
          tone === 'dark' ? 'text-muted-foreground' : 'text-primary-foreground/70',
        )}
      >
        Bridal Beauty Studio
      </span>
    </Link>
  )
}
