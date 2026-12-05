'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { Bell, Brush, CalendarDays, LayoutDashboard, LogOut, Menu, Users, X } from 'lucide-react'
import { Logo } from '@/components/brand/logo'
import { notifications as seed } from '@/lib/mock-data'
import type { UserRole } from '@/lib/types'
import { cn } from '@/lib/utils'

const ROLE_META: Record<UserRole, { label: string; user: string; icon: typeof Users }> = {
  customer: { label: 'Bride Portal', user: 'Priya Sharma', icon: CalendarDays },
  admin: { label: 'Studio Admin', user: 'Lakshmi Rao', icon: LayoutDashboard },
  artist: { label: 'Artist Desk', user: 'Meera Raghavan', icon: Brush },
}

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const role = (pathname.split('/')[2] as UserRole) || 'customer'
  const [open, setOpen] = useState(false)
  const [bellOpen, setBellOpen] = useState(false)
  const [items, setItems] = useState(seed)
  const bellRef = useRef<HTMLDivElement>(null)
  const unread = items.filter((n) => n.unread).length

  useEffect(() => {
    if (!bellOpen) return
    const onClick = (e: MouseEvent) => bellRef.current && !bellRef.current.contains(e.target as Node) && setBellOpen(false)
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setBellOpen(false)
    document.addEventListener('mousedown', onClick)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onClick)
      document.removeEventListener('keydown', onKey)
    }
  }, [bellOpen])

  const nav = (
    <nav aria-label="Dashboards" className="flex flex-col gap-1">
      {(Object.keys(ROLE_META) as UserRole[]).map((r) => {
        const Icon = ROLE_META[r].icon
        const active = r === role
        return (
          <Link
            key={r}
            href={`/dashboard/${r}`}
            onClick={() => setOpen(false)}
            aria-current={active ? 'page' : undefined}
            className={cn(
              'flex h-11 items-center gap-3 rounded-xl px-4 text-sm transition-colors',
              active ? 'bg-primary-foreground/10 text-primary-foreground' : 'text-primary-foreground/60 hover:bg-primary-foreground/5 hover:text-primary-foreground',
            )}
          >
            <Icon className="size-4" aria-hidden />
            {ROLE_META[r].label}
          </Link>
        )
      })}
    </nav>
  )

  const sidebar = (
    <div className="flex h-full flex-col gap-10 bg-primary p-6 text-primary-foreground">
      <Link href="/" aria-label="Swarna Atelier home" className="[&_*]:text-primary-foreground">
        <Logo />
      </Link>
      <div className="flex flex-col gap-3">
        <p className="eyebrow px-4 text-gold">Workspace</p>
        {nav}
      </div>
      <div className="mt-auto flex flex-col gap-3 border-t border-primary-foreground/15 pt-6">
        <div className="flex items-center gap-3 px-2">
          <span className="flex size-10 items-center justify-center rounded-full bg-gold font-medium text-gold-foreground">
            {ROLE_META[role].user
              .split(' ')
              .map((w) => w[0])
              .join('')}
          </span>
          <div className="flex flex-col">
            <span className="text-sm">{ROLE_META[role].user}</span>
            <span className="text-xs text-primary-foreground/60">{ROLE_META[role].label}</span>
          </div>
        </div>
        <Link href="/login" className="flex h-10 items-center gap-3 rounded-xl px-4 text-sm text-primary-foreground/60 hover:text-primary-foreground">
          <LogOut className="size-4" aria-hidden /> Sign out
        </Link>
      </div>
    </div>
  )

  return (
    <div className="flex min-h-dvh bg-background">
      <aside className="sticky top-0 hidden h-dvh w-72 shrink-0 lg:block">{sidebar}</aside>

      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-50 lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <button type="button" className="absolute inset-0 bg-foreground/50" aria-label="Close menu" onClick={() => setOpen(false)} />
            <motion.div className="relative h-full w-72" initial={{ x: -288 }} animate={{ x: 0 }} exit={{ x: -288 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}>
              {sidebar}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-40 flex h-16 items-center justify-between gap-4 border-b bg-background/85 px-4 backdrop-blur md:px-8">
          <div className="flex items-center gap-3">
            <button type="button" onClick={() => setOpen(true)} className="flex size-10 items-center justify-center rounded-full hover:bg-secondary lg:hidden" aria-label="Open menu">
              <Menu className="size-5" aria-hidden />
            </button>
            <p className="font-serif text-xl text-primary">{ROLE_META[role].label}</p>
          </div>

          <div ref={bellRef} className="relative">
            <button
              type="button"
              onClick={() => setBellOpen((v) => !v)}
              aria-expanded={bellOpen}
              aria-label={`Notifications, ${unread} unread`}
              className="relative flex size-10 items-center justify-center rounded-full hover:bg-secondary"
            >
              <Bell className="size-5" aria-hidden />
              {unread > 0 && <span className="absolute top-2 right-2 size-2 rounded-full bg-gold" aria-hidden />}
            </button>
            <AnimatePresence>
              {bellOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.98 }}
                  transition={{ duration: 0.2 }}
                  className="absolute right-0 mt-2 w-[min(22rem,calc(100vw-2rem))] origin-top-right overflow-hidden rounded-2xl border bg-card shadow-lift"
                  role="region"
                  aria-label="Notifications"
                >
                  <div className="flex items-center justify-between border-b px-5 py-4">
                    <p className="font-medium">Notifications</p>
                    <button type="button" className="text-xs text-primary hover:underline" onClick={() => setItems((p) => p.map((n) => ({ ...n, unread: false })))}>
                      Mark all read
                    </button>
                  </div>
                  <ul className="max-h-96 overflow-y-auto">
                    {items.map((n) => (
                      <li key={n.id} className={cn('flex gap-3 border-b px-5 py-4 last:border-0', n.unread && 'bg-secondary/50')}>
                        <span className={cn('mt-1.5 size-2 shrink-0 rounded-full', n.unread ? 'bg-gold' : 'bg-transparent')} aria-hidden />
                        <div className="flex flex-col gap-1">
                          <p className="text-sm font-medium">{n.title}</p>
                          <p className="text-sm leading-relaxed text-muted-foreground">{n.body}</p>
                          <p className="text-xs text-muted-foreground">{n.time}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </header>
        <main id="main" className="flex-1 px-4 py-8 md:px-8 md:py-10">
          <AnimatePresence mode="wait">
            <motion.div key={pathname} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
              {children}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
      <button type="button" className="sr-only" onClick={() => setOpen(false)} aria-hidden tabIndex={-1}>
        <X />
      </button>
    </div>
  )
}
