import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import { Toaster } from '@/components/ui/sonner'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })
const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
  style: ['normal', 'italic'],
})

// Falls back to the current hero photo until public/og-image.(png|jpg) is added.
const socialImage = process.env.NEXT_PUBLIC_OG_IMAGE
  ? { url: process.env.NEXT_PUBLIC_OG_IMAGE, width: 1200, height: 630, alt: 'Beautybride luxury bridal beauty studio' }
  : { url: '/images/hero-bride.png', width: 768, height: 1376, alt: 'Bride styled by Beautybride' }

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'),
  title: {
    default: 'Beautybride | Luxury Bridal Makeup, Hair & Saree Draping',
    template: '%s | Beautybride',
  },
  description:
    'Beautybride is a luxury bridal beauty studio offering couture makeup, bridal hairstyling and heritage saree draping for brides and their families.',
  applicationName: 'Beautybride',
  appleWebApp: { title: 'Beautybride' },
  keywords: [
    'bridal makeup',
    'bridal hairstyle',
    'saree draping',
    'wedding makeup artist',
    'luxury beauty studio',
  ],
  openGraph: {
    title: 'Beautybride | Luxury Bridal Beauty Studio',
    description: 'Couture bridal makeup, hairstyling and saree draping.',
    siteName: 'Beautybride',
    locale: 'en_IN',
    images: [socialImage],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    images: [socialImage],
  },
  generator: 'v0.app',
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', sizes: '32x32', type: 'image/png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', sizes: '32x32', type: 'image/png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: { url: '/apple-icon.png', sizes: '180x180' },
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#4A292B',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} bg-background`}>
      <body className="font-sans antialiased" suppressHydrationWarning>
        {children}
        <Toaster position="top-center" richColors={false} />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
