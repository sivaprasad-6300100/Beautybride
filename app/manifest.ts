import { existsSync } from 'node:fs'
import { join } from 'node:path'
import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  // Only list icons that exist, so the manifest never points at a missing file.
  const icons = [192, 512]
    .filter((size) => existsSync(join(process.cwd(), 'public', `icon-${size}.png`)))
    .map((size) => ({ src: `/icon-${size}.png`, sizes: `${size}x${size}`, type: 'image/png' }))

  return {
    name: 'Beautybride',
    short_name: 'Beautybride',
    description: 'Luxury bridal makeup, hairstyling and saree draping.',
    start_url: '/',
    display: 'standalone',
    background_color: '#F5EFE6',
    theme_color: '#4A292B',
    icons,
  }
}
