'use client'

import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { Check, Clock, MapPin } from 'lucide-react'
import type { ArtistAppointment } from '@/lib/types'
import { cn } from '@/lib/utils'

export function ArtistBoard({ data }: { data: ArtistAppointment[] }) {
  const [appts, setAppts] = useState(data)
  const [activeId, setActiveId] = useState(data[0]?.id)
  const active = appts.find((a) => a.id === activeId)

  const toggle = (idx: number) =>
    setAppts((p) => p.map((a) => (a.id === activeId ? { ...a, checklist: a.checklist.map((c, i) => (i === idx ? { ...c, done: !c.done } : c)) } : a)))

  const setStatus = (status: ArtistAppointment['status']) => setAppts((p) => p.map((a) => (a.id === activeId ? { ...a, status } : a)))

  return (
    <div className="grid gap-6 xl:grid-cols-3">
      <ol className="flex flex-col gap-3" aria-label="Today's schedule">
        {appts.map((a) => (
          <li key={a.id}>
            <button
              type="button"
              onClick={() => setActiveId(a.id)}
              aria-pressed={a.id === activeId}
              className={cn('flex w-full gap-4 rounded-2xl border p-4 text-left transition-all', a.id === activeId ? 'border-primary bg-primary text-primary-foreground shadow-lift' : 'bg-card hover:border-primary/40')}
            >
              <span className="font-serif text-2xl tabular-nums">{a.time}</span>
              <span className="flex flex-col gap-1">
                <span className="font-medium">{a.clientName}</span>
                <span className={cn('text-xs', a.id === activeId ? 'text-primary-foreground/70' : 'text-muted-foreground')}>
                  {a.type} · {a.status}
                </span>
              </span>
            </button>
          </li>
        ))}
      </ol>

      <AnimatePresence mode="wait">
        {active && (
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35 }}
            className="flex flex-col gap-6 rounded-3xl border bg-card p-6 shadow-soft xl:col-span-2"
          >
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex flex-col gap-2">
                <p className="eyebrow text-gold">{active.type} · {active.bookingId}</p>
                <h2 className="text-3xl text-primary">{active.clientName}</h2>
                <p className="flex items-center gap-2 text-sm text-muted-foreground"><Clock className="size-4" aria-hidden /> Start {active.time}</p>
                <p className="flex items-center gap-2 text-sm text-muted-foreground"><MapPin className="size-4" aria-hidden /> {active.venue}</p>
              </div>
              <div className="flex rounded-full bg-secondary p-1" role="group" aria-label="Appointment status">
                {(['Scheduled', 'In Progress', 'Completed'] as const).map((s) => (
                  <button key={s} type="button" aria-pressed={active.status === s} onClick={() => setStatus(s)} className={cn('rounded-full px-3 py-1.5 text-xs transition-colors', active.status === s ? 'bg-card text-primary shadow-soft' : 'text-muted-foreground')}>
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {[
                { t: 'Makeup', style: active.preferences.makeupStyle, notes: active.preferences.makeupNotes },
                { t: 'Hair', style: active.preferences.hairStyle, notes: active.preferences.hairNotes },
                { t: 'Drape', style: active.preferences.drapeStyle, notes: active.preferences.drapeNotes },
              ].map((p) => (
                <div key={p.t} className="flex flex-col gap-2 rounded-2xl bg-secondary/60 p-4">
                  <p className="eyebrow text-gold">{p.t}</p>
                  <p className="font-medium">{p.style}</p>
                  <p className="text-sm leading-relaxed text-muted-foreground">{p.notes}</p>
                </div>
              ))}
            </div>

            <div className="grid gap-4 rounded-2xl border border-destructive/30 bg-destructive/5 p-4 text-sm md:grid-cols-2">
              <p><span className="font-medium">Skin:</span> {active.preferences.skinType}</p>
              <p><span className="font-medium text-destructive">Allergies:</span> {active.preferences.allergies}</p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div className="flex flex-col gap-3">
                <h3 className="text-xl text-primary">Kit checklist</h3>
                <ul className="flex flex-col gap-2">
                  {active.checklist.map((c, i) => (
                    <li key={c.label}>
                      <label className="flex cursor-pointer items-center gap-3 rounded-xl border p-3 text-sm has-focus-visible:ring-2 has-focus-visible:ring-ring">
                        <input type="checkbox" checked={c.done} onChange={() => toggle(i)} className="sr-only" />
                        <span className={cn('flex size-5 items-center justify-center rounded-md border transition-colors', c.done && 'border-primary bg-primary text-primary-foreground')}>
                          {c.done && <Check className="size-3.5" aria-hidden />}
                        </span>
                        <span className={cn(c.done && 'text-muted-foreground line-through')}>{c.label}</span>
                      </label>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-col gap-3">
                <h3 className="text-xl text-primary">References</h3>
                <ul className="grid grid-cols-3 gap-2">
                  {active.references.map((r) => (
                    <li key={r} className="aspect-square overflow-hidden rounded-xl bg-secondary">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={r} alt={`Reference from ${active.clientName}`} className="size-full object-cover" />
                    </li>
                  ))}
                </ul>
                <ul className="flex flex-wrap gap-2">
                  {active.services.map((s) => (
                    <li key={s} className="rounded-full border px-3 py-1 text-xs">{s}</li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
