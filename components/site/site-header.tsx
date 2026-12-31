'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ChevronDown, Menu, X } from 'lucide-react'
import { Logo } from '@/components/brand/logo'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const serviceLinks = [
  { href: '/services/makeup', label: 'Makeup' },
  { href: '/services/hairstyle', label: 'Hairstyling' },
  { href: '/services/saree-draping', label: 'Saree Draping' },
]

const links = [
  { href: '/about', label: 'About' },
  { href: '/packages', label: 'Bridal Packages' },
  { href: '/gallery', label: 'Portfolio' },
  { href: '/reviews', label: 'Reviews' },
  { href: '/artists', label: 'Artists' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/contact', label: 'Contact' },
]

export function SiteHeader() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const reduce = useReducedMotion()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  // transparent only at the top of the homepage, where the dark video sits behind
  const home = pathname === '/'
  const clear = home && !scrolled
  const tone = (active: boolean) =>
    clear
      ? active ? 'text-gold' : 'text-primary-foreground hover:text-gold'
      : active ? 'text-primary' : 'text-foreground/80 hover:text-primary'

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`)

  // also closes the menu when the tapped link is the page you're already on
  const close = () => setOpen(false)

  return (
    <header
      className={cn(
        'sticky top-0 z-50 transition-all duration-500',
        home && '-mb-20', // lets the video slide up behind the navbar
        clear ? 'bg-transparent' : scrolled ? 'bg-background/90 shadow-soft' : 'bg-background',
        // blur would trap the full-screen mobile menu inside the header
        !clear && !open && 'backdrop-blur-md',
      )}
    >
      <div className="container-lux flex h-20 items-center justify-between gap-6">
        <Logo tone={clear ? 'light' : 'dark'} />

        <nav aria-label="Primary" className="hidden items-center gap-7 xl:flex">
          <div className="group relative">
            <button
              type="button"
              className={cn(
                'flex items-center gap-1 text-sm transition-colors',
                tone(pathname.startsWith('/services')),
              )}
              aria-haspopup="true"
            >
              Services <ChevronDown className="size-3.5 transition-transform group-hover:rotate-180" aria-hidden />
            </button>
            <div className="invisible absolute top-full left-1/2 -translate-x-1/2 pt-4 opacity-0 transition-all duration-300 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
              <ul className="flex w-56 flex-col gap-1 rounded-2xl border bg-card p-2 shadow-lift">
                {serviceLinks.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="block rounded-xl px-4 py-2.5 text-sm text-foreground/80 transition-colors hover:bg-background hover:text-primary"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={cn('relative text-sm transition-colors', tone(isActive(l.href)))}
            >
              {l.label}
              {isActive(l.href) && (
                <motion.span
                  layoutId="nav-underline"
                  className="absolute -bottom-1.5 left-0 h-px w-full bg-gold"
                />
              )}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 xl:flex">
          <Link href="/login" className={cn('text-sm transition-colors', tone(false))}>
            Sign in
          </Link>
          <Link href="/book" className={cn(buttonVariants(), 'h-11 rounded-full px-6', clear && 'bg-gold text-gold-foreground hover:bg-gold/90')}>
            Book Appointment
          </Link>
        </div>

        <button
          type="button"
          className={cn('inline-flex size-11 items-center justify-center rounded-full border xl:hidden', clear && 'border-primary-foreground/40 text-primary-foreground')}
          onClick={() => setOpen(true)}
          aria-label="Open menu"
          aria-expanded={open}
          aria-controls="mobile-nav"
        >
          <Menu className="size-5" aria-hidden />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-x-0 top-0 z-50 flex h-dvh flex-col bg-primary text-primary-foreground xl:hidden"
            initial={{ opacity: 0, y: reduce ? 0 : -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduce ? 0 : -16 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="container-lux flex h-20 shrink-0 items-center justify-between">
              <Logo tone="light" />
              <button
                type="button"
                className="inline-flex size-11 items-center justify-center rounded-full border border-primary-foreground/30"
                onClick={close}
                aria-label="Close menu"
              >
                <X className="size-5" aria-hidden />
              </button>
            </div>

            <nav aria-label="Mobile" className="container-lux min-h-0 flex-1 overflow-y-auto pb-6">
              <p id="mobile-services" className="pb-3 text-sm text-primary-foreground/60">
                Services
              </p>
              <ul aria-labelledby="mobile-services" className="grid grid-cols-3 gap-2">
                {serviceLinks.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      onClick={close}
                      aria-current={isActive(l.href) ? 'page' : undefined}
                      className={cn(
                        'flex h-full min-h-16 items-center justify-center rounded-2xl border px-2 text-center font-serif text-base leading-tight',
                        isActive(l.href) ? 'border-gold text-gold' : 'border-primary-foreground/20',
                      )}
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>

              <ul className="mt-6 grid grid-cols-2 gap-x-6">
                {links.map((l) => (
                  <li key={l.href} className="border-b border-primary-foreground/10">
                    <Link
                      href={l.href}
                      onClick={close}
                      aria-current={isActive(l.href) ? 'page' : undefined}
                      className={cn('block py-3.5 font-serif text-lg', isActive(l.href) && 'text-gold')}
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="container-lux flex shrink-0 flex-col gap-3 border-t border-primary-foreground/10 pt-4 pb-[calc(1rem+env(safe-area-inset-bottom))]">
              <Link href="/book" onClick={close} className="flex h-12 items-center justify-center rounded-full bg-gold font-medium text-gold-foreground">
                Book Appointment
              </Link>
              <Link href="/login" onClick={close} className="flex h-11 items-center justify-center text-sm">
                Sign in / Register
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}