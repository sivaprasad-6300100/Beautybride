'use client'

import Link from 'next/link'
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from 'motion/react'
import { useEffect, useRef, useState } from 'react'

type Step = { months?: number; days?: number; when: string; title: string; text: string; adds: string }

const STEPS: Step[] = [
  { months: 6, when: '6 months before', title: 'Save your date', text: 'Choose your package and lead artist.', adds: 'A fresh start' },
  { months: 3, when: '3 months before', title: 'Skin consultation', text: 'Get a care plan made for your skin.', adds: 'Skin care' },
  { months: 1, when: '1 month before', title: 'Your trial', text: 'Try the makeup and hair, and change what you like.', adds: 'Your bindi' },
  { days: 7, when: '1 week before', title: 'Final details', text: 'Confirm your saree, jewellery and timings.', adds: 'Your jewellery' },
  { days: 0, when: 'Wedding day', title: 'You shine', text: 'Makeup, hair, draping and touch-ups.', adds: 'The bridal veil' },
]

const WIDE = 'M100 56 C200 56 200 128 300 128 S400 56 500 56 S600 128 700 128 S800 56 900 56'
const TALL = 'M14 50 C14 100 34 100 34 150 S14 200 14 250 S34 300 34 350 S14 400 14 450'
const GOLD = '#b08d4f'
const fmt = new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })

/* "YYYY-MM-DD" as local time, so the day never shifts with the time zone */
const parse = (iso: string) => {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, m - 1, d)
}

function dueDate(wedding: Date, { months, days }: Step) {
  const y = wedding.getFullYear()
  const m = wedding.getMonth() - (months ?? 0)
  const lastDay = new Date(y, m + 1, 0).getDate() // 31 Aug minus 6 months is the end of Feb, not March
  return new Date(y, m, Math.min(wedding.getDate(), lastDay) - (days ?? 0))
}

function Thread({ d, box, clip, className }: { d: string; box: string; clip: MotionValue<string> | string; className: string }) {
  const line = { d, fill: 'none', stroke: GOLD, vectorEffect: 'non-scaling-stroke' as const, strokeLinecap: 'round' as const }
  return (
    <div aria-hidden className={`pointer-events-none absolute ${className}`}>
      <svg viewBox={box} preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible">
        <path {...line} strokeWidth="2" strokeDasharray="4 8" opacity="0.45" />
      </svg>
      <motion.div className="absolute inset-0" style={{ clipPath: clip }}>
        <svg viewBox={box} preserveAspectRatio="none" className="size-full overflow-visible">
          <path {...line} strokeWidth="8" opacity="0.18" />
          <path {...line} strokeWidth="2.5" />
        </svg>
      </motion.div>
    </div>
  )
}

/* Cartoon bride: each touch fades in when the thread reaches her */
function Girl({ step, lit }: { step: number; lit: boolean }) {
  const bride = step === 4
  const touch = (show: boolean) => ({ opacity: show && lit ? 1 : 0, transition: 'opacity .6s ease .15s' })
  return (
    <svg viewBox="0 0 100 100" className={`size-full rounded-full border-2 bg-[#f7ddd5] transition-all duration-500 ${lit ? 'border-[#b08d4f] shadow-[0_14px_30px_-12px_rgba(74,41,43,0.45)]' : 'border-[#e8cf9a]/50 opacity-70 grayscale'}`} aria-hidden>
      <path style={touch(bride)} d="M8 100 C6 40 18 3 50 3 S94 40 92 100 Z" fill="#b3243b" stroke="#e8cf9a" strokeWidth="3" />
      <circle cx="50" cy="17" r="13" fill="#2b1714" />
      <path d="M20 66 C14 30 30 17 50 17 S86 30 80 66 Z" fill="#2b1714" />
      <path d="M43 68 h14 v14 h-14 Z" fill="#e9ae86" />
      <path d="M18 100 C20 84 34 78 50 78 S80 84 82 100 Z" fill={bride && lit ? '#8e1c30' : '#c65b73'} />
      <ellipse cx="50" cy="52" rx="23" ry="25" fill="#f6c3a0" />
      <path d="M26 50 C25 28 38 24 50 27 C62 24 75 28 74 50 C68 36 58 33 50 30 C42 33 32 36 26 50 Z" fill="#2b1714" />
      {[40, 60].map((x) => (
        <g key={x}>
          <ellipse cx={x} cy="51" rx="3.8" ry="4.6" fill="#2b1714" />
          <circle cx={x + 1.3} cy="49.3" r="1.4" fill="#fff" />
          <path d={`M${x - 5} 47 q5 -4 10 0 M${x - 6} 42 q6 -3 12 0`} fill="none" stroke="#2b1714" strokeWidth="1.3" strokeLinecap="round" />
        </g>
      ))}
      <circle cx="34" cy="61" r="4.5" fill="#ef7f86" opacity="0.5" />
      <circle cx="66" cy="61" r="4.5" fill="#ef7f86" opacity="0.5" />
      <path d="M43 65 q7 8 14 0 q-7 2 -14 0 Z" fill="#c2304a" />
      <path style={touch(step === 1)} d="M28 37 Q50 22 72 37" fill="none" stroke="#f58fa8" strokeWidth="6" strokeLinecap="round" />
      <circle style={touch(step >= 2)} cx="50" cy="40" r="1.8" fill="#c2304a" />
      <g style={touch(step >= 3)} fill="#e8b84a">
        <circle cx="27" cy="63" r="3.5" />
        <circle cx="73" cy="63" r="3.5" />
        <path d="M36 80 Q50 96 64 80" fill="none" stroke="#e8b84a" strokeWidth="3.5" />
        <circle cx="50" cy="89" r="3.5" />
      </g>
      <g style={touch(bride)} fill="#e8b84a">
        <path d="M50 17 V32" stroke="#e8b84a" strokeWidth="1.8" />
        <circle cx="50" cy="34" r="3.2" />
        <circle cx="45.5" cy="60" r="2" fill="none" stroke="#e8b84a" />
      </g>
    </svg>
  )
}

export function BridalJourney() {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const [reached, setReached] = useState(0)
  const [date, setDate] = useState('')
  const [today, setToday] = useState('')

  // Set after mount so server and client render the same HTML
  useEffect(() => {
    const now = new Date()
    setToday([now.getFullYear(), now.getMonth() + 1, now.getDate()].map((n) => String(n).padStart(2, '0')).join('-'))
  }, [])

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 55%'] })
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 25 })
  // Step nodes sit at 10%, 30% … 90% along both threads
  useMotionValueEvent(progress, 'change', (v) => setReached(Math.max(0, Math.floor((v - 0.08) / 0.2) + 1)))

  const across = useTransform(progress, (v) => `inset(-20% ${(1 - v) * 100}% -20% 0)`)
  const down = useTransform(progress, (v) => `inset(0 -50% ${(1 - v) * 100}% -50%)`)

  const wedding = date && today && date >= today ? parse(date) : null

  return (
    <section className="relative py-20 text-[#4a292b] md:py-28" aria-labelledby="journey-title">
      <div className="container-lux relative">
        <div className="mx-auto max-w-2xl text-center">
          <h2 id="journey-title" className="font-serif text-4xl leading-tight text-balance md:text-6xl">
            Your journey to the wedding day
          </h2>
          <p className="mt-4 text-[#6b605a] md:text-lg">Add your wedding date to see when each step is due.</p>
          <label className="mt-6 inline-flex flex-wrap items-center justify-center gap-3 rounded-full border border-[#b08d4f] px-6 py-3 font-medium">
            Wedding date
            <input type="date" min={today} value={date} onChange={(e) => setDate(e.target.value)} className="bg-transparent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4a292b]" />
          </label>
          <p role="status" className="mt-2 min-h-6 text-sm">
            {date && today && date < today ? 'That date has passed. Choose today or a later date.' : wedding ? 'Your dates are shown below.' : ''}
          </p>
        </div>

        <div ref={ref} className="relative mt-12">
          <Thread d={WIDE} box="0 0 1000 184" clip={reduce ? 'none' : across} className="inset-x-0 top-0 hidden h-[184px] lg:block" />
          <Thread d={TALL} box="0 0 48 500" clip={reduce ? 'none' : down} className="inset-y-0 left-0 w-12 lg:hidden" />

          <ol className="relative grid auto-rows-fr lg:auto-rows-auto lg:grid-cols-5">
            {STEPS.map((s, i) => {
              const lit = !!reduce || i < reached
              const due = wedding ? dueDate(wedding, s) : null
              const overdue = due !== null && due < parse(today)
              return (
                <li key={s.when} className="relative flex items-center gap-5 py-4 lg:flex-col lg:items-stretch lg:py-0 lg:text-center">
                  <span className={`relative z-10 -ml-2 w-16 shrink-0 lg:ml-0 lg:h-[196px] lg:w-28 lg:translate-x-0 lg:self-center ${i % 2 ? 'translate-x-[10px] lg:pt-[72px]' : '-translate-x-[10px]'}`}>
                    <motion.span className="block size-16 lg:size-28" initial={false} animate={{ scale: lit ? 1 : 0.82 }} transition={{ type: 'spring', stiffness: 260, damping: 16 }}>
                      <Girl step={i} lit={lit} />
                    </motion.span>
                  </span>
                  <div className={`flex-1 rounded-2xl p-4 ${i === STEPS.length - 1 ? 'bg-[#4a292b] text-[#f5efe6] shadow-lift' : ''}`}>
                    <p className="text-sm font-medium">{s.when}</p>
                    {due && (
                      <p className="text-sm tabular-nums">
                        {overdue ? 'Due now, so book soon' : <time>{fmt.format(due)}</time>}
                      </p>
                    )}
                    <h3 className="mt-1 font-serif text-2xl leading-snug">{s.title}</h3>
                    <p className="mt-2 text-[0.95rem] leading-relaxed opacity-80">{s.text}</p>
                    <p className="mt-3 text-sm italic opacity-80">{s.adds}</p>
                  </div>
                </li>
              )
            })}
          </ol>
        </div>

        <div className="mt-14 text-center">
          <Link href={wedding ? `/book?date=${date}` : '/book'} className="inline-block rounded-full bg-[#4a292b] px-10 py-4 font-medium text-[#f5efe6] shadow-lift transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4a292b]">
            Book your date
          </Link>
        </div>
      </div>
    </section>
  )
}