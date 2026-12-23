import { existsSync } from 'node:fs'

// Returns the public URL of the first file that exists, or '' if none does.
const asset = (...paths) => paths.find((p) => existsSync(new URL(`./public${p}`, import.meta.url))) ?? ''

/** @type {import('next').NextConfig} */
const nextConfig = {
  env: {
    NEXT_PUBLIC_LOGO_DARK: asset('/brand/logo-dark.svg', '/brand/logo-dark.png'),
    NEXT_PUBLIC_LOGO_LIGHT: asset('/brand/logo-light.svg', '/brand/logo-light.png'),
    NEXT_PUBLIC_OG_IMAGE: asset('/og-image.png', '/og-image.jpg'),
  },
  allowedDevOrigins: ['10.196.222.223', '192.168.*.*', '10.*.*.*'],
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig