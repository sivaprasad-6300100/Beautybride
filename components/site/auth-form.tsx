'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { Loader2 } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { api } from '@/lib/api/services'
import type { UserRole } from '@/lib/types'
import { cn } from '@/lib/utils'

const ROLES: { value: UserRole; label: string }[] = [
  { value: 'customer', label: 'Bride' },
  { value: 'artist', label: 'Artist' },
  { value: 'admin', label: 'Studio admin' },
]

export function AuthForm() {
  const router = useRouter()
  const [mode, setMode] = useState<'login' | 'register'>('login')
  const [role, setRole] = useState<UserRole>('customer')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [pending, setPending] = useState(false)

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const d = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>
    const next: Record<string, string> = {}
    if (mode === 'register' && !d.name?.trim()) next.name = 'Please enter your name.'
    if (mode === 'register' && !/^[+\d\s-]{10,}$/.test(d.phone ?? '')) next.phone = 'Enter a valid phone number.'
    if (!/^\S+@\S+\.\S+$/.test(d.email ?? '')) next.email = 'Enter a valid email.'
    if ((d.password ?? '').length < 8) next.password = 'Password must be at least 8 characters.'
    setErrors(next)
    if (Object.keys(next).length) return

    setPending(true)
    try {
      if (mode === 'login') await api.login({ email: d.email, password: d.password })
      else await api.register({ name: d.name, email: d.email, phone: d.phone, password: d.password })
      toast.success(mode === 'login' ? 'Welcome back.' : 'Your account is ready.')
      router.push(`/dashboard/${role}`)
    } catch {
      toast.error('We could not sign you in. Please check your details.')
    } finally {
      setPending(false)
    }
  }

  const input = (name: string, label: string, type = 'text', autoComplete?: string) => (
    <div className="flex flex-col gap-2">
      <Label htmlFor={name}>{label}</Label>
      <Input
        id={name}
        name={name}
        type={type}
        autoComplete={autoComplete}
        className="h-11"
        aria-invalid={Boolean(errors[name]) || undefined}
        aria-describedby={errors[name] ? `${name}-err` : undefined}
      />
      {errors[name] && (
        <p id={`${name}-err`} className="text-sm text-destructive">
          {errors[name]}
        </p>
      )}
    </div>
  )

  return (
    <div className="flex flex-col gap-8">
      <div className="grid grid-cols-2 rounded-full bg-secondary p-1" role="tablist" aria-label="Account">
        {(['login', 'register'] as const).map((m) => (
          <button
            key={m}
            role="tab"
            type="button"
            aria-selected={mode === m}
            onClick={() => {
              setMode(m)
              setErrors({})
            }}
            className={cn('h-10 rounded-full text-sm font-medium transition-colors', mode === m ? 'bg-card text-primary shadow-soft' : 'text-muted-foreground')}
          >
            {m === 'login' ? 'Sign in' : 'Create account'}
          </button>
        ))}
      </div>

      <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
        {mode === 'register' && input('name', 'Full name', 'text', 'name')}
        {input('email', 'Email', 'email', 'email')}
        {mode === 'register' && input('phone', 'Phone', 'tel', 'tel')}
        {input('password', 'Password', 'password', mode === 'login' ? 'current-password' : 'new-password')}

        <fieldset className="flex flex-col gap-2">
          <legend className="mb-2 text-sm font-medium">Continue as (demo)</legend>
          <div className="flex flex-wrap gap-2">
            {ROLES.map((r) => (
              <label
                key={r.value}
                className={cn(
                  'cursor-pointer rounded-full border px-4 py-2 text-sm transition-colors has-focus-visible:ring-2 has-focus-visible:ring-ring',
                  role === r.value ? 'border-primary bg-primary text-primary-foreground' : 'hover:border-primary/40',
                )}
              >
                <input type="radio" name="role" value={r.value} checked={role === r.value} onChange={() => setRole(r.value)} className="sr-only" />
                {r.label}
              </label>
            ))}
          </div>
        </fieldset>

        <Button type="submit" disabled={pending} className="mt-2 h-12 rounded-full">
          {pending && <Loader2 className="size-4 animate-spin" aria-hidden />}
          {mode === 'login' ? 'Sign in' : 'Create account'}
        </Button>
      </form>
    </div>
  )
}
