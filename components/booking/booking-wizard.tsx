'use client'

import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useMemo, useState } from 'react'
import { ArrowLeft, ArrowRight, Check, ImagePlus, Loader2, X } from 'lucide-react'
import { Button, buttonVariants } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { api } from '@/lib/api/services'
import { formatCurrency } from '@/lib/format'
import { artists, CATEGORY_META, packages, services } from '@/lib/mock-data'
import type { ServiceCategory } from '@/lib/types'
import { cn } from '@/lib/utils'

const STEPS = ['Services', 'Date & Artist', 'Your Details', 'References', 'Review'] as const
const EVENTS = ['Wedding', 'Muhurtham', 'Reception', 'Engagement', 'Haldi / Mehendi', 'Pre-wedding Shoot']
const TIMES = ['04:30', '05:30', '07:00', '09:00', '12:00', '16:00', '17:30']

type FormState = {
  packageId: string
  serviceIds: string[]
  event: string
  date: string
  time: string
  artistId: string
  venue: string
  name: string
  email: string
  phone: string
  skinType: string
  notes: string
  files: File[]
}

export function BookingWizard() {
  const params = useSearchParams()
  const reduce = useReducedMotion()
  const offerCode = params.get('offer') ?? ''
  const [step, setStep] = useState(0)
  const [dir, setDir] = useState(1)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [pending, setPending] = useState(false)
  const [confirmed, setConfirmed] = useState<string | null>(null)
  const [f, setF] = useState<FormState>(() => ({
    packageId: params.get('package') ?? '',
    serviceIds: params.get('service') ? [params.get('service') as string] : [],
    event: 'Wedding',
    date: '',
    time: '',
    artistId: '',
    venue: '',
    name: '',
    email: '',
    phone: '',
    skinType: '',
    notes: '',
    files: [],
  }))

  const set = <K extends keyof FormState>(k: K, v: FormState[K]) => setF((p) => ({ ...p, [k]: v }))
  const pkg = packages.find((p) => p.id === f.packageId)
  const chosen = services.filter((s) => f.serviceIds.includes(s.id))
  const artist = artists.find((a) => a.id === f.artistId)
  const total = useMemo(() => (pkg?.price ?? 0) + chosen.reduce((sum, s) => sum + s.priceFrom, 0), [pkg, chosen])

  function validate(i: number) {
    const e: Record<string, string> = {}
    if (i === 0 && !pkg && chosen.length === 0) e.services = 'Choose a package or at least one service.'
    if (i === 1) {
      if (!f.date) e.date = 'Select your event date.'
      else if (new Date(f.date) < new Date(new Date().toDateString())) e.date = 'Date must be in the future.'
      if (!f.time) e.time = 'Select a start time.'
      if (!f.venue.trim()) e.venue = 'Enter the venue.'
    }
    if (i === 2) {
      if (!f.name.trim()) e.name = 'Enter your name.'
      if (!/^\S+@\S+\.\S+$/.test(f.email)) e.email = 'Enter a valid email.'
      if (!/^[+\d\s-]{10,}$/.test(f.phone)) e.phone = 'Enter a valid phone number.'
    }
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const go = (to: number) => {
    if (to > step && !validate(step)) return
    setDir(to > step ? 1 : -1)
    setStep(to)
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
  }

  async function submit() {
    setPending(true)
    const body = new FormData()
    body.append('package', f.packageId)
    f.serviceIds.forEach((id) => body.append('services', id))
    ;(['event', 'date', 'time', 'artistId', 'venue', 'name', 'email', 'phone', 'skinType', 'notes'] as const).forEach((k) => body.append(k, f[k]))
    f.files.forEach((file) => body.append('references', file))
    try {
      const res = await api.createBooking(body)
      setConfirmed(res.id)
    } finally {
      setPending(false)
    }
  }

  const err = (k: string) => errors[k] && <p className="text-sm text-destructive" role="alert">{errors[k]}</p>

  if (confirmed) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: reduce ? 1 : 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="mx-auto flex max-w-xl flex-col items-center gap-6 rounded-[2rem] bg-card p-10 text-center shadow-lift md:p-14"
      >
        <motion.span
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 0.15 }}
          className="flex size-16 items-center justify-center rounded-full bg-gold text-gold-foreground"
        >
          <Check className="size-8" aria-hidden />
        </motion.span>
        <h2 className="text-4xl text-primary">Request received</h2>
        <p className="leading-relaxed text-muted-foreground">
          Your reference is <strong className="text-foreground">{confirmed}</strong>. Our coordinator will call you to confirm the consultation and share your quotation.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/dashboard/customer" className={cn(buttonVariants(), 'h-12 rounded-full px-6')}>
            Go to my dashboard
          </Link>
          <Link href="/" className={cn(buttonVariants({ variant: 'outline' }), 'h-12 rounded-full px-6')}>
            Back home
          </Link>
        </div>
      </motion.div>
    )
  }

  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <div className="lg:col-span-8">
        <ol className="mb-10 flex gap-2" aria-label="Booking progress">
          {STEPS.map((s, i) => (
            <li key={s} className="flex flex-1 flex-col gap-2">
              <span className="relative h-1 overflow-hidden rounded-full bg-secondary">
                <motion.span
                  className="absolute inset-y-0 left-0 bg-primary"
                  initial={false}
                  animate={{ width: i <= step ? '100%' : '0%' }}
                  transition={{ duration: 0.5 }}
                />
              </span>
              <span className={cn('hidden text-xs md:block', i === step ? 'text-primary' : 'text-muted-foreground')} aria-current={i === step ? 'step' : undefined}>
                {s}
              </span>
            </li>
          ))}
        </ol>

        <AnimatePresence mode="wait" custom={dir}>
          <motion.div
            key={step}
            custom={dir}
            initial={{ opacity: 0, x: reduce ? 0 : dir * 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: reduce ? 0 : dir * -40 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-8"
          >
            <h2 className="text-3xl text-primary md:text-4xl">
              <span className="sr-only">Step {step + 1} of {STEPS.length}: </span>
              {STEPS[step]}
            </h2>

            {step === 0 && (
              <>
                <fieldset className="flex flex-col gap-3">
                  <legend className="eyebrow mb-3 text-gold">Bridal package</legend>
                  <div className="grid gap-3 md:grid-cols-3">
                    {packages.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        aria-pressed={f.packageId === p.id}
                        onClick={() => set('packageId', f.packageId === p.id ? '' : p.id)}
                        className={cn(
                          'flex flex-col gap-1 rounded-2xl border p-5 text-left transition-all',
                          f.packageId === p.id ? 'border-primary bg-primary text-primary-foreground shadow-lift' : 'bg-card hover:border-primary/40',
                        )}
                      >
                        <span className="font-serif text-lg">{p.name}</span>
                        <span className={cn('text-sm', f.packageId === p.id ? 'text-primary-foreground/70' : 'text-muted-foreground')}>{formatCurrency(p.price)}</span>
                      </button>
                    ))}
                  </div>
                </fieldset>
                {(Object.keys(CATEGORY_META) as ServiceCategory[]).map((cat) => (
                  <fieldset key={cat} className="flex flex-col gap-3">
                    <legend className="eyebrow mb-3 text-gold">{CATEGORY_META[cat].title} (add-on)</legend>
                    <div className="grid gap-2 md:grid-cols-2">
                      {services
                        .filter((s) => s.category === cat)
                        .map((s) => {
                          const on = f.serviceIds.includes(s.id)
                          return (
                            <label key={s.id} className={cn('flex cursor-pointer items-center gap-3 rounded-xl border p-4 transition-colors has-focus-visible:ring-2 has-focus-visible:ring-ring', on ? 'border-primary bg-secondary' : 'bg-card hover:border-primary/40')}>
                              <input
                                type="checkbox"
                                className="sr-only"
                                checked={on}
                                onChange={() => set('serviceIds', on ? f.serviceIds.filter((x) => x !== s.id) : [...f.serviceIds, s.id])}
                              />
                              <span className={cn('flex size-5 shrink-0 items-center justify-center rounded-md border', on && 'border-primary bg-primary text-primary-foreground')}>
                                {on && <Check className="size-3.5" aria-hidden />}
                              </span>
                              <span className="flex-1 text-sm">{s.name}</span>
                              <span className="text-sm text-muted-foreground">{formatCurrency(s.priceFrom)}</span>
                            </label>
                          )
                        })}
                    </div>
                  </fieldset>
                ))}
                {err('services')}
              </>
            )}

            {step === 1 && (
              <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-2">
                  <Label>Occasion</Label>
                  <div className="flex flex-wrap gap-2">
                    {EVENTS.map((e) => (
                      <button key={e} type="button" aria-pressed={f.event === e} onClick={() => set('event', e)} className={cn('rounded-full border px-4 py-2 text-sm transition-colors', f.event === e ? 'border-primary bg-primary text-primary-foreground' : 'bg-card hover:border-primary/40')}>
                        {e}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="grid gap-5 md:grid-cols-2">
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="date">Event date</Label>
                    <Input id="date" type="date" value={f.date} onChange={(e) => set('date', e.target.value)} className="h-11" aria-invalid={Boolean(errors.date) || undefined} />
                    {err('date')}
                  </div>
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="venue">Venue</Label>
                    <Input id="venue" value={f.venue} onChange={(e) => set('venue', e.target.value)} placeholder="Venue name, city" className="h-11" aria-invalid={Boolean(errors.venue) || undefined} />
                    {err('venue')}
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <Label>Ready-by start time</Label>
                  <div className="flex flex-wrap gap-2">
                    {TIMES.map((t) => (
                      <button key={t} type="button" aria-pressed={f.time === t} onClick={() => set('time', t)} className={cn('h-11 min-w-20 rounded-xl border px-4 text-sm tabular-nums transition-colors', f.time === t ? 'border-primary bg-primary text-primary-foreground' : 'bg-card hover:border-primary/40')}>
                        {t}
                      </button>
                    ))}
                  </div>
                  {err('time')}
                </div>
                <fieldset className="flex flex-col gap-3">
                  <legend className="mb-2 text-sm font-medium">Preferred artist (optional)</legend>
                  <div className="grid gap-3 md:grid-cols-3">
                    {artists.map((a) => (
                      <button key={a.id} type="button" aria-pressed={f.artistId === a.id} onClick={() => set('artistId', f.artistId === a.id ? '' : a.id)} className={cn('flex items-center gap-3 rounded-2xl border p-3 text-left transition-colors', f.artistId === a.id ? 'border-primary bg-secondary' : 'bg-card hover:border-primary/40')}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={a.image} alt="" className="size-12 rounded-full object-cover" />
                        <span className="flex flex-col">
                          <span className="text-sm font-medium">{a.name}</span>
                          <span className="text-xs text-muted-foreground">{a.role}</span>
                        </span>
                      </button>
                    ))}
                  </div>
                </fieldset>
              </div>
            )}

            {step === 2 && (
              <div className="flex flex-col gap-5">
                <div className="grid gap-5 md:grid-cols-2">
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="bname">Full name</Label>
                    <Input id="bname" autoComplete="name" value={f.name} onChange={(e) => set('name', e.target.value)} className="h-11" aria-invalid={Boolean(errors.name) || undefined} />
                    {err('name')}
                  </div>
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="bphone">Phone / WhatsApp</Label>
                    <Input id="bphone" type="tel" autoComplete="tel" value={f.phone} onChange={(e) => set('phone', e.target.value)} className="h-11" aria-invalid={Boolean(errors.phone) || undefined} />
                    {err('phone')}
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="bemail">Email</Label>
                  <Input id="bemail" type="email" autoComplete="email" value={f.email} onChange={(e) => set('email', e.target.value)} className="h-11" aria-invalid={Boolean(errors.email) || undefined} />
                  {err('email')}
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="skin">Skin type & allergies</Label>
                  <Input id="skin" value={f.skinType} onChange={(e) => set('skinType', e.target.value)} placeholder="e.g. Oily T-zone, allergic to fragrance" className="h-11" />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="notes">Look preferences</Label>
                  <Textarea id="notes" rows={4} value={f.notes} onChange={(e) => set('notes', e.target.value)} placeholder="Makeup style, hairstyle, drape style, jewellery you will wear…" />
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="flex flex-col gap-5">
                <p className="leading-relaxed text-muted-foreground">Upload inspiration photos, your outfit and jewellery. Your artist reviews these before your consultation.</p>
                <label className="flex cursor-pointer flex-col items-center gap-3 rounded-3xl border-2 border-dashed bg-card p-10 text-center transition-colors hover:border-primary/50 has-focus-visible:ring-2 has-focus-visible:ring-ring">
                  <ImagePlus className="size-8 text-gold" aria-hidden />
                  <span className="font-medium">Choose images</span>
                  <span className="text-sm text-muted-foreground">JPG or PNG, up to 10 MB each</span>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    className="sr-only"
                    onChange={(e) => set('files', [...f.files, ...Array.from(e.target.files ?? []).filter((x) => x.size <= 10 * 1024 * 1024)].slice(0, 12))}
                  />
                </label>
                {f.files.length > 0 && (
                  <ul className="grid grid-cols-3 gap-3 md:grid-cols-4">
                    {f.files.map((file, i) => (
                      <li key={`${file.name}-${i}`} className="relative aspect-square overflow-hidden rounded-xl bg-secondary">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={URL.createObjectURL(file)} alt={file.name} className="size-full object-cover" />
                        <button type="button" onClick={() => set('files', f.files.filter((_, j) => j !== i))} className="absolute top-1.5 right-1.5 flex size-7 items-center justify-center rounded-full bg-card" aria-label={`Remove ${file.name}`}>
                          <X className="size-4" aria-hidden />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}

            {step === 4 && (
              <dl className="grid gap-4 rounded-3xl bg-card p-6 shadow-soft md:grid-cols-2 md:p-8">
                {[
                  ['Package', pkg?.name ?? 'Custom'],
                  ['Add-on services', chosen.map((s) => s.name).join(', ') || '—'],
                  ['Occasion', f.event],
                  ['Date & time', `${f.date} at ${f.time}`],
                  ['Venue', f.venue],
                  ['Artist', artist?.name ?? 'Studio will assign'],
                  ['Name', f.name],
                  ['Contact', `${f.phone} · ${f.email}`],
                  ['References', `${f.files.length} image(s)`],
                  ['Offer code', offerCode || '—'],
                ].map(([k, v]) => (
                  <div key={k} className="flex flex-col gap-1">
                    <dt className="eyebrow text-gold">{k}</dt>
                    <dd className="leading-relaxed">{v}</dd>
                  </div>
                ))}
              </dl>
            )}
          </motion.div>
        </AnimatePresence>

        <div className="mt-10 flex items-center justify-between gap-4">
          <Button type="button" variant="ghost" onClick={() => go(step - 1)} disabled={step === 0} className="h-12 rounded-full px-5">
            <ArrowLeft className="size-4" aria-hidden /> Back
          </Button>
          {step < STEPS.length - 1 ? (
            <Button type="button" onClick={() => go(step + 1)} className="h-12 rounded-full px-8">
              Continue <ArrowRight className="size-4" aria-hidden />
            </Button>
          ) : (
            <Button type="button" onClick={submit} disabled={pending} className="h-12 rounded-full bg-gold px-8 text-gold-foreground hover:bg-gold/90">
              {pending && <Loader2 className="size-4 animate-spin" aria-hidden />}
              Submit booking request
            </Button>
          )}
        </div>
      </div>

      <aside className="lg:col-span-4">
        <div className="sticky top-28 flex flex-col gap-5 rounded-3xl bg-primary p-7 text-primary-foreground">
          <p className="eyebrow text-gold">Your selection</p>
          <ul className="flex flex-col gap-3 text-sm">
            {pkg && (
              <li className="flex justify-between gap-4">
                <span>{pkg.name}</span>
                <span>{formatCurrency(pkg.price)}</span>
              </li>
            )}
            {chosen.map((s) => (
              <li key={s.id} className="flex justify-between gap-4 text-primary-foreground/80">
                <span>{s.name}</span>
                <span>{formatCurrency(s.priceFrom)}</span>
              </li>
            ))}
            {!pkg && chosen.length === 0 && <li className="text-primary-foreground/60">Nothing selected yet.</li>}
          </ul>
          <div className="flex items-baseline justify-between border-t border-primary-foreground/20 pt-5">
            <span className="text-sm text-primary-foreground/70">Estimated total</span>
            <span className="font-serif text-3xl">{formatCurrency(total)}</span>
          </div>
          <p className="text-xs leading-relaxed text-primary-foreground/60">50% advance confirms your date. Final quotation shared after consultation.</p>
        </div>
      </aside>
    </div>
  )
}
