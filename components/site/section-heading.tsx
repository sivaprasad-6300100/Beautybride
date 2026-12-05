import { Reveal } from '@/components/motion/reveal'
import { cn } from '@/lib/utils'

type Props = {
  eyebrow: string
  title: React.ReactNode
  description?: string
  align?: 'left' | 'center'
  className?: string
}

export function SectionHeading({ eyebrow, title, description, align = 'left', className }: Props) {
  return (
    <Reveal
      className={cn(
        'flex max-w-2xl flex-col gap-4',
        align === 'center' && 'mx-auto items-center text-center',
        className,
      )}
    >
      <p className="eyebrow flex items-center gap-3 text-gold">
        <span className="h-px w-8 bg-gold" aria-hidden />
        {eyebrow}
      </p>
      <h2 className="text-4xl leading-tight text-balance text-primary md:text-5xl">{title}</h2>
      {description && <p className="text-pretty leading-relaxed text-muted-foreground md:text-lg">{description}</p>}
    </Reveal>
  )
}
