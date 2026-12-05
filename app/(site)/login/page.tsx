import type { Metadata } from 'next'
import Image from 'next/image'
import { AuthForm } from '@/components/site/auth-form'

export const metadata: Metadata = {
  title: 'Sign in',
  description: 'Sign in or create your Swarna Atelier account to manage your bridal bookings.',
  robots: { index: false },
}

export default function LoginPage() {
  return (
    <section className="container-lux grid items-center gap-12 py-12 lg:grid-cols-2 lg:py-20">
      <div className="relative hidden aspect-[4/5] overflow-hidden rounded-[2rem] lg:block">
        <Image src="/images/gallery-2.png" alt="" fill sizes="50vw" className="object-cover" />
        <div className="absolute inset-x-6 bottom-6 rounded-2xl bg-card/90 p-6 backdrop-blur">
          <p className="font-serif text-2xl leading-snug text-primary">
            {'“Every detail of my trial, references and payments in one calm place.”'}
          </p>
          <p className="mt-2 text-sm text-muted-foreground">Priya S., Bride 2027</p>
        </div>
      </div>
      <div className="mx-auto flex w-full max-w-md flex-col gap-8">
        <div className="flex flex-col gap-3">
          <p className="eyebrow text-gold">Your Atelier Account</p>
          <h1 className="text-5xl text-primary">Welcome.</h1>
          <p className="leading-relaxed text-muted-foreground">Track appointments, upload references and view invoices.</p>
        </div>
        <AuthForm />
      </div>
    </section>
  )
}
