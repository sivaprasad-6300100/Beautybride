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
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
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
              className={cn(
                'relative text-sm transition-colors',
                tone(isActive(l.href)),
              )}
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
            className="fixed inset-0 z-50 flex flex-col bg-primary text-primary-foreground xl:hidden"
            initial={{ opacity: 0, y: reduce ? 0 : -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduce ? 0 : -16 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="container-lux flex h-20 items-center justify-between">
              <Logo tone="light" />
              <button
                type="button"
                className="inline-flex size-11 items-center justify-center rounded-full border border-primary-foreground/30"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
              >
                <X className="size-5" aria-hidden />
              </button>
            </div>
            <nav aria-label="Mobile" className="container-lux flex flex-1 flex-col gap-1 overflow-y-auto py-6">
              {[...serviceLinks, ...links].map((l, i) => (
                <motion.div
                  key={l.href}
                  initial={{ opacity: 0, x: reduce ? 0 : -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: reduce ? 0 : 0.05 * i + 0.1 }}
                >
                  <Link
                    href={l.href}
                    className="block border-b border-primary-foreground/10 py-3.5 font-serif text-2xl"
                  >
                    {l.label}
                  </Link>
                </motion.div>
              ))}
              <div className="mt-8 flex flex-col gap-3">
                <Link href="/book" className="flex h-12 items-center justify-center rounded-full bg-gold font-medium text-gold-foreground">
                  Book Appointment
                </Link>
                <Link href="/login" className="flex h-12 items-center justify-center rounded-full border border-primary-foreground/30">
                  Sign in / Register
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}