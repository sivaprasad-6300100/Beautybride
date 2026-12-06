import Link from 'next/link'
import { Check, Minus } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { formatCurrency } from '@/lib/format'
import { packages } from '@/lib/mock-data'
import { cn } from '@/lib/utils'

// true = included, false = not included, string = custom text.
// Keys p1, p2, p3 match the package ids in lib/mock-data.ts
type Cell = boolean | string

const rows: { label: string; values: Record<string, Cell> }[] = [
  {
    label: 'Events covered',
    values: { p1: 'Wedding morning', p2: 'Wedding + reception', p3: 'Up to 4 events' },
  },
  { label: 'Bridal makeup', values: { p1: 'Airbrush', p2: true, p3: true } },
  { label: 'Hairstyling', values: { p1: 'Braid or bun', p2: true, p3: true } },
  { label: 'Saree draping', values: { p1: 'Kanjeevaram drape', p2: true, p3: true } },
  { label: 'Trial sessions', values: { p1: 'Add-on', p2: '1 full trial', p3: '2 trials' } },
  { label: 'Pre-wedding skin consultation', values: { p1: true, p2: false, p3: false } },
  { label: 'Lead artist with on-call assistant', values: { p1: false, p2: true, p3: false } },
  { label: 'On-site touch-ups', values: { p1: false, p2: '4 hours', p3: 'Team on location' } },
  { label: 'Bride + family members styled', values: { p1: false, p2: false, p3: 'Bride + 6 family' } },
  { label: 'Complimentary pre-bridal facial', values: { p1: false, p2: false, p3: true } },
]

function CellView({ value }: { value: Cell }) {
  if (value === true) {
    return (
      <>
        <Check className="mx-auto size-5 text-gold" aria-hidden />
        <span className="sr-only">Included</span>
      </>
    )
  }
  if (value === false) {
    return (
      <>
        <Minus className="mx-auto size-5 text-muted-foreground/50" aria-hidden />
        <span className="sr-only">Not included</span>
      </>
    )
  }
  return <span className="text-sm text-foreground">{value}</span>
}

export function PackageComparison() {
  return (
    <div className="overflow-x-auto rounded-3xl bg-card shadow-soft">
      <table className="w-full min-w-[40rem] border-collapse text-left">
        <caption className="sr-only">Comparison of bridal packages</caption>
        <thead>
          <tr className="border-b">
            <th scope="col" className="sticky left-0 bg-card p-5" />
            {packages.map((p) => (
              <th key={p.id} scope="col" className="p-5 text-center align-bottom">
                {p.featured && <p className="eyebrow mb-2 text-gold">Most loved</p>}
                <p className="font-serif text-xl text-primary">{p.name}</p>
                <p className="mt-1 text-sm font-normal text-muted-foreground">
                  {formatCurrency(p.price)}
                </p>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.label} className="border-b last:border-b-0">
              <th
                scope="row"
                className="sticky left-0 bg-card p-5 text-sm font-medium text-foreground"
              >
                {r.label}
              </th>
              {packages.map((p) => (
                <td key={p.id} className="p-5 text-center">
                  <CellView value={r.values[p.id] ?? false} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <td className="sticky left-0 bg-card p-5" />
            {packages.map((p) => (
              <td key={p.id} className="p-5 text-center">
                <Link
                  href={`/book?package=${p.id}`}
                  className={cn(
                    buttonVariants({ variant: p.featured ? 'default' : 'outline' }),
                    'rounded-full px-6',
                  )}
                >
                  Book this package
                </Link>
              </td>
            ))}
          </tr>
        </tfoot>
      </table>
    </div>
  )
}