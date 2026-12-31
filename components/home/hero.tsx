'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Cormorant_Garamond, Jost } from 'next/font/google'
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from 'motion/react'
import { useCallback, useEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react'
import { ArrowRight, Brush, Flower2, Pause, Play, Scissors, Star, type LucideIcon } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

/* ------------------------------------------------------------------ */
/* Fonts: elegant serif for display, clean geometric sans for body     */
/* (loaded here so the hero is self-contained; no layout changes)      */
/* ------------------------------------------------------------------ */

const display = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-hero-display',
  display: 'swap',
})

const body = Jost({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-hero-body',
  display: 'swap',
})

/* ------------------------------------------------------------------ */
/* Config                                                              */
/* ------------------------------------------------------------------ */

const EASE = [0.22, 1, 0.36, 1] as const

// ---- VIDEO: unchanged ----
const HERO_VIDEO = '/videos/hero.mp4'
const HERO_POSTER = '/images/hero-poster.webp'
const FOCUS = 'object-[68%_50%] md:object-center'

// Light zoom-out on the film. Set to 1 to switch it off completely.
const ZOOM_START = 1.08
const ZOOM_SECONDS = 12

const GOLD = '#c6a66b'
const HEADLINE = ['Become the', 'most luminous', 'version of you.'] as const

// The three signature services shown under the headline
const SERVICES: { icon: LucideIcon; title: string; note: string }[] = [
  { icon: Brush, title: 'Bridal Makeup', note: 'HD, airbrush & soft glam' },
  { icon: Scissors, title: 'Hairstyling', note: 'Buns, braids & flower work' },
  { icon: Flower2, title: 'Saree Draping', note: 'Kanjivaram, Banarasi & more' },
]

// Subtle film grain (inline SVG, no extra request)
const GRAIN =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .55 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")"

/* ------------------------------------------------------------------ */
/* Motion variants                                                     */
/* ------------------------------------------------------------------ */

const stack: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
}

const rise = (distance: number): Variants => ({
  hidden: { opacity: 0, y: distance },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
})

// Headline lines slide up from behind a mask while the blur clears.
const maskLine = (reduce: boolean): Variants => ({
  hidden: { y: reduce ? '0%' : '112%', opacity: reduce ? 0 : 1, filter: reduce ? 'blur(0px)' : 'blur(6px)' },
  show: {
    y: '0%',
    opacity: 1,
    filter: 'blur(0px)',
    transition: { duration: 1.2, ease: EASE },
  },
})

/* ------------------------------------------------------------------ */
/* Magnetic wrapper: the button leans gently toward the mouse          */
/* ------------------------------------------------------------------ */

function Magnetic({ children, strength = 0.22 }: { children: ReactNode; strength?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 16, mass: 0.25 })
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 16, mass: 0.25 })

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    x.set((e.clientX - (r.left + r.width / 2)) * strength)
    y.set((e.clientY - (r.top + r.height / 2)) * strength)
  }
  const reset = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div ref={ref} style={{ x, y }} onPointerMove={onMove} onPointerLeave={reset} className="w-full sm:w-auto">
      {children}
    </motion.div>
  )
}

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

export function Hero() {
  const reduce = !!useReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const userPaused = useRef(false)

  const [ready, setReady] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [canPlay, setCanPlay] = useState(false)

  /* ---------- Scroll depth ---------- */
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] })
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 })
  const mediaY = useTransform(progress, [0, 1], ['-5%', reduce ? '-5%' : '7%'])
  const contentY = useTransform(progress, [0, 1], [0, reduce ? 0 : -70])
  const contentOpacity = useTransform(progress, [0, 0.65], [1, reduce ? 1 : 0])

  /* ---------- Cursor glow (mouse only) ---------- */
  const mx = useSpring(useMotionValue(-400), { stiffness: 90, damping: 24 })
  const my = useSpring(useMotionValue(-400), { stiffness: 90, damping: 24 })
  const glow = useMotionTemplate`radial-gradient(520px circle at ${mx}px ${my}px, rgba(198,166,107,0.14), transparent 65%)`

  const onSectionMove = (e: PointerEvent<HTMLElement>) => {
    if (reduce || e.pointerType !== 'mouse' || !sectionRef.current) return
    const r = sectionRef.current.getBoundingClientRect()
    mx.set(e.clientX - r.left)
    my.set(e.clientY - r.top)
  }

  /* ---------- Video behaviour (same as original + pause when off-screen) ---------- */
  useEffect(() => {
    const v = videoRef.current
    if (!v || reduce) return
    setCanPlay(true)
    v.muted = true
    v.play().catch(() => {})
  }, [reduce])

  useEffect(() => {
    const v = videoRef.current
    const el = sectionRef.current
    if (!v || !el || reduce) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!userPaused.current) v.play().catch(() => {})
        } else {
          v.pause()
        }
      },
      { threshold: 0.15 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [reduce])

  const toggle = useCallback(() => {
    const v = videoRef.current
    if (!v) return
    if (v.paused) {
      userPaused.current = false
      void v.play()
    } else {
      userPaused.current = true
      v.pause()
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      onPointerMove={onSectionMove}
      aria-label="Beautybride, couture bridal beauty"
      className={cn(
        display.variable,
        body.variable,
        'font-[family-name:var(--font-hero-body)] antialiased',
        'relative isolate flex min-h-[calc(100svh-3.8rem)] items-end overflow-hidden bg-[#1f1413] text-primary-foreground md:min-h-[calc(100svh-2.5rem)] md:items-center',
      )}
    >
      {/* ================= FILM (video untouched) ================= */}
      <div className="absolute inset-0 -z-10">
        <motion.div className="absolute inset-x-0 -inset-y-[10%]" style={{ y: mediaY }}>
          <motion.div
            className="absolute inset-0 will-change-transform"
            initial={{ scale: reduce ? 1 : ZOOM_START }}
            animate={{ scale: 1 }}
            transition={{ duration: ZOOM_SECONDS, ease: [0.16, 0.84, 0.3, 1] }}
          >
            <Image src={HERO_POSTER} alt="" fill priority sizes="100vw" className={cn('object-cover', FOCUS)} />
            <video
              ref={videoRef}
              src={HERO_VIDEO}
              poster={HERO_POSTER}
              muted
              loop
              playsInline
              preload="auto"
              aria-hidden
              tabIndex={-1}
              onPlaying={() => {
                setReady(true)
                setPlaying(true)
              }}
              onPause={() => setPlaying(false)}
              className={cn(
                'absolute inset-0 size-full object-cover transition-opacity duration-1000',
                FOCUS,
                ready ? 'opacity-100' : 'opacity-0',
              )}
            />
          </motion.div>
        </motion.div>

        {/* Brand tint */}
        <div aria-hidden className="absolute inset-0 bg-[#351D22]/35 mix-blend-multiply" />

        {/* Readability gradients (slightly deeper on the text side for crisper type) */}
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(to_top,#1f1413_0%,rgba(31,20,19,0.92)_36%,rgba(31,20,19,0.35)_66%,transparent_88%)] md:bg-[linear-gradient(90deg,rgba(31,20,19,0.95)_0%,rgba(31,20,19,0.8)_34%,rgba(31,20,19,0.25)_64%,transparent_100%),linear-gradient(to_top,rgba(31,20,19,0.65)_0%,transparent_30%)]"
        />

        {/* Soft shade behind the transparent navbar */}
        <div aria-hidden className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/60 to-transparent" />

        {/* Vignette */}
        <div
          aria-hidden
          className="absolute inset-0 bg-[radial-gradient(120%_90%_at_30%_50%,transparent_55%,rgba(20,12,12,0.45)_100%)]"
        />

        {/* Cursor glow */}
        {!reduce && (
          <motion.div aria-hidden className="absolute inset-0 hidden md:block" style={{ backgroundImage: glow }} />
        )}

        {/* Film grain */}
        <div
          aria-hidden
          className="absolute inset-0 opacity-[0.07] mix-blend-overlay"
          style={{ backgroundImage: GRAIN }}
        />

        {/* Opening curtain */}
        {!reduce && (
          <motion.div
            aria-hidden
            className="absolute inset-0 bg-[#1f1413]"
            initial={{ opacity: 1 }}
            animate={{ opacity: 0 }}
            transition={{ duration: 1.4, ease: 'easeOut' }}
          />
        )}
      </div>

      {/* ================= PAUSE / PLAY ================= */}
      {canPlay && (
        <motion.button
          type="button"
          onClick={toggle}
          aria-label={playing ? 'Pause background video' : 'Play background video'}
          aria-pressed={!playing}
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: EASE, delay: 1.4 }}
          whileTap={{ scale: 0.92 }}
          className="absolute top-24 right-4 z-20 grid size-10 place-items-center rounded-full border border-primary-foreground/35 bg-black/30 text-primary-foreground backdrop-blur-sm transition-colors hover:border-gold hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold md:top-24 md:right-6"
        >
          {playing ? <Pause className="size-4" aria-hidden /> : <Play className="size-4" aria-hidden />}
        </motion.button>
      )}

      {/* ================= TEXT ================= */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="container-lux relative z-10 pt-36 pb-20 sm:pb-16 md:pt-36 md:pb-24"
      >
        <motion.div
          variants={stack}
          initial="hidden"
          animate="show"
          className="flex max-w-[34rem] flex-col gap-5 sm:gap-6 lg:max-w-[44rem]"
        >
          {/* Eyebrow */}
          <motion.p
            variants={rise(14)}
            className="flex items-center gap-3 text-[0.7rem] font-medium uppercase tracking-[0.34em] text-gold sm:text-xs"
          >
            <motion.span
              aria-hidden
              className="h-px w-10 origin-left bg-gold sm:w-14"
              variants={{
                hidden: { scaleX: reduce ? 1 : 0 },
                show: { scaleX: 1, transition: { duration: 1, ease: EASE } },
              }}
            />
            Couture Bridal Beauty · Hyderabad and Benguluru
          </motion.p>

          {/* Headline */}
          <h1 className="font-[family-name:var(--font-hero-display)] text-balance text-[3.1rem] font-medium leading-[0.98] tracking-[-0.015em] text-primary-foreground [text-shadow:0_2px_36px_rgba(0,0,0,0.45)] sm:text-[4.75rem] lg:text-[6rem]">
            {HEADLINE.map((text, i) => (
              <span key={text} className="block overflow-hidden py-[0.1em] -my-[0.1em] pr-[0.12em] -mr-[0.12em]">
                <motion.span variants={maskLine(reduce)} className="block will-change-transform">
                  {i === 1 ? (
                    // Gold italic line with a slow light sweep that crosses it once the reveal is done.
                    <motion.span
                      className="inline-block bg-clip-text pr-[0.08em] font-normal italic text-transparent"
                      style={{
                        backgroundImage: `linear-gradient(100deg, ${GOLD} 0%, ${GOLD} 38%, #f4e3b8 50%, ${GOLD} 62%, ${GOLD} 100%)`,
                        backgroundSize: '250% 100%',
                      }}
                      initial={{ backgroundPosition: '100% 0%' }}
                      animate={{ backgroundPosition: reduce ? '100% 0%' : ['100% 0%', '0% 0%'] }}
                      transition={{ duration: 2.6, ease: 'easeInOut', delay: 1.6 }}
                    >
                      {text}
                    </motion.span>
                  ) : (
                    text
                  )}
                </motion.span>
              </span>
            ))}
          </h1>

          {/* Paragraph with a gold side rule */}
          <motion.div variants={rise(22)} className="flex gap-4">
            <motion.span
              aria-hidden
              className="mt-1 w-px origin-top self-stretch bg-gradient-to-b from-gold/80 to-transparent"
              variants={{
                hidden: { scaleY: reduce ? 1 : 0 },
                show: { scaleY: 1, transition: { duration: 1.1, ease: EASE } },
              }}
            />
            <p className="max-w-[30rem] text-pretty text-[0.95rem] font-light leading-[1.75] tracking-[0.01em] text-primary-foreground/85 md:text-[1.075rem]">
              Signature bridal makeup, sculpted hairstyling and heritage saree draping, perfected by artists who
              have styled over four thousand brides.
            </p>
          </motion.div>

          {/* Services */}
          <motion.ul
            variants={rise(20)}
            aria-label="Our signature services"
            className="grid max-w-[34rem] grid-cols-3 divide-x divide-primary-foreground/15 border-y border-primary-foreground/15 py-4"
          >
            {SERVICES.map(({ icon: Icon, title, note }) => (
              <li key={title} className="flex flex-col gap-1.5 px-3 first:pl-0 last:pr-0 sm:px-5">
                <Icon className="size-[1.15rem] text-gold" aria-hidden />
                <span className="text-[0.8rem] font-medium leading-tight tracking-wide sm:text-sm">{title}</span>
                <span className="hidden text-xs font-light leading-snug text-primary-foreground/65 sm:block">
                  {note}
                </span>
              </li>
            ))}
          </motion.ul>

          {/* CTAs */}
          <motion.div variants={rise(22)} className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
            <Magnetic>
              <Link
                href="/book"
                className={cn(
                  buttonVariants(),
                  'group relative h-13 w-full gap-2 overflow-hidden rounded-full bg-gold px-8 text-[0.8rem] font-medium uppercase tracking-[0.18em] text-gold-foreground shadow-[0_12px_32px_-12px_rgba(198,166,107,0.8)] transition-shadow duration-300 hover:bg-gold hover:shadow-[0_18px_40px_-12px_rgba(198,166,107,0.95)] sm:w-auto',
                )}
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-white/40 opacity-0 blur-md transition-all duration-700 ease-out group-hover:left-[120%] group-hover:opacity-100"
                />
                <span className="relative">Book Appointment</span>
                <ArrowRight
                  className="relative size-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden
                />
              </Link>
            </Magnetic>

            <Link
              href="/packages"
              className={cn(
                buttonVariants({ variant: 'outline' }),
                'group relative h-13 rounded-full border-primary-foreground/40 bg-transparent px-8 text-[0.8rem] font-medium uppercase tracking-[0.18em] text-primary-foreground backdrop-blur-[2px] transition-colors duration-300 hover:border-gold/70 hover:bg-primary-foreground/10 hover:text-primary-foreground',
              )}
            >
              <span className="relative">
                Explore Packages
                <span
                  aria-hidden
                  className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-gold transition-transform duration-500 ease-out group-hover:scale-x-100"
                />
              </span>
            </Link>
          </motion.div>

          {/* Social proof */}
          <motion.div
            variants={rise(18)}
            className="hidden items-center gap-4 border-t border-primary-foreground/20 pt-6 sm:flex"
          >
            <div className="flex -space-x-3">
              {['/images/artist-1.png', '/images/artist-2.png', '/images/artist-3.png'].map((src, i) => (
                <motion.span
                  key={src}
                  className="block"
                  initial={{ opacity: 0, x: reduce ? 0 : -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, ease: EASE, delay: 1.2 + i * 0.1 }}
                  whileHover={{ y: -3, zIndex: 5 }}
                >
                  <Image
                    src={src}
                    alt=""
                    width={40}
                    height={40}
                    className="size-10 rounded-full border-2 border-[#1f1413] object-cover"
                  />
                </motion.span>
              ))}
            </div>

            <div className="text-sm">
              <p className="flex items-center gap-1 font-medium">
                {Array.from({ length: 5 }).map((_, i) => (
                  <motion.span
                    key={i}
                    className="inline-flex"
                    initial={{ opacity: 0, scale: reduce ? 1 : 0.4, rotate: reduce ? 0 : -30 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    transition={{ duration: 0.5, ease: EASE, delay: 1.4 + i * 0.08 }}
                  >
                    <Star className="size-3.5 fill-gold text-gold" aria-hidden />
                  </motion.span>
                ))}
                <span className="ml-1 tabular-nums">4.9 / 5</span>
              </p>
              <p className="font-light text-primary-foreground/70">from 1,800+ verified bridal reviews</p>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* ================= SEASON NOTE ================= */}
      <motion.aside
        aria-label="Booking availability"
        className="absolute right-8 bottom-24 z-10 hidden max-w-[15rem] flex-col gap-1 overflow-hidden rounded-2xl border border-primary-foreground/20 bg-black/35 p-5 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.7)] backdrop-blur-md lg:flex"
        initial={{ opacity: 0, y: reduce ? 0 : 28, filter: reduce ? 'blur(0px)' : 'blur(8px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        transition={{ duration: 0.9, ease: EASE, delay: 1.6 }}
      >
        <span
          aria-hidden
          className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,#c6a66b,transparent)]"
        />
        <p className="flex items-center gap-2 text-[0.68rem] font-medium uppercase tracking-[0.3em] text-gold">
          <span className="relative flex size-1.5" aria-hidden>
            {!reduce && <span className="absolute inline-flex size-full animate-ping rounded-full bg-gold/70" />}
            <span className="relative inline-flex size-1.5 rounded-full bg-gold" />
          </span>
          Now booking
        </p>
        <p className="font-[family-name:var(--font-hero-display)] text-2xl font-medium leading-snug">
          Wedding season <span className="whitespace-nowrap">2026–27</span>
        </p>
        <p className="text-sm font-light text-primary-foreground/75">Limited Signature dates remaining</p>
      </motion.aside>

      {/* ================= SCROLL CUE ================= */}
      {!reduce && (
        <motion.div
          aria-hidden
          className="absolute bottom-6 left-1/2 z-10 hidden h-12 w-px -translate-x-1/2 overflow-hidden bg-primary-foreground/20 xl:block"
          style={{ opacity: contentOpacity }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.2, duration: 0.8 }}
        >
          <motion.span
            className="absolute inset-x-0 top-0 h-4 bg-gold"
            animate={{ y: ['-100%', '300%'] }}
            transition={{ duration: 1.8, ease: 'easeInOut', repeat: Infinity, repeatDelay: 0.6 }}
          />
        </motion.div>
      )}

      {/* Gold hairline at the base */}
      <motion.div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-px origin-center bg-[linear-gradient(90deg,transparent,#c6a66b,transparent)] opacity-70"
        initial={{ scaleX: reduce ? 1 : 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.6, ease: EASE, delay: 0.6 }}
      />
    </section>
  )
}