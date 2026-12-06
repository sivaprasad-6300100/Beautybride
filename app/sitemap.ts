import type { MetadataRoute } from 'next'
import { posts } from '@/lib/blog'

const base = (process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000').replace(/\/$/, '')

const routes = [
  '',
  '/about',
  '/packages',
  '/gallery',
  '/artists',
  '/pricing',
  '/contact',
  '/reviews',
  '/book',
  '/services/makeup',
  '/services/hairstyle',
  '/services/saree-draping',
  '/privacy',
  '/terms',
  '/cancellation',
  ...posts.map((p) => `/blog/${p.slug}`),
]

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
    changeFrequency: path === '' ? 'weekly' : 'monthly',
    priority: path === '' ? 1 : 0.7,
  }))
}