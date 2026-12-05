import { apiRequest, isApiConfigured, type Paginated } from './client'
import * as mock from '../mock-data'
import type { Artist, Booking, BridalPackage, Client, GalleryItem, Payment, Service } from '../types'

const delay = (ms = 350) => new Promise((r) => setTimeout(r, ms))

async function list<T>(endpoint: string, fallback: T[]): Promise<T[]> {
  if (!isApiConfigured) {
    await delay()
    return fallback
  }
  const data = await apiRequest<Paginated<T> | T[]>(endpoint)
  return Array.isArray(data) ? data : data.results
}

/** Endpoints mirror DRF ViewSet routes registered with a DefaultRouter. */
export const endpoints = {
  services: '/services/',
  packages: '/packages/',
  artists: '/artists/',
  gallery: '/gallery/',
  bookings: '/bookings/',
  clients: '/clients/',
  payments: '/payments/',
  enquiries: '/enquiries/',
  authLogin: '/auth/token/',
  authRegister: '/auth/register/',
} as const

export const api = {
  services: () => list<Service>(endpoints.services, mock.services),
  packages: () => list<BridalPackage>(endpoints.packages, mock.packages),
  artists: () => list<Artist>(endpoints.artists, mock.artists),
  gallery: () => list<GalleryItem>(endpoints.gallery, mock.gallery),
  bookings: () => list<Booking>(endpoints.bookings, mock.bookings),
  clients: () => list<Client>(endpoints.clients, mock.clients),
  payments: () => list<Payment>(endpoints.payments, mock.payments),

  async createBooking(payload: FormData) {
    if (!isApiConfigured) {
      await delay(900)
      return { id: `BK-${Math.floor(2100 + Math.random() * 800)}` }
    }
    return apiRequest<{ id: string }>(endpoints.bookings, { method: 'POST', body: payload })
  },

  async sendEnquiry(payload: Record<string, string>) {
    if (!isApiConfigured) {
      await delay(700)
      return { ok: true }
    }
    return apiRequest<{ ok: boolean }>(endpoints.enquiries, { method: 'POST', body: payload })
  },

  async login(payload: { email: string; password: string }) {
    if (!isApiConfigured) {
      await delay(700)
      return { access: 'demo', refresh: 'demo' }
    }
    return apiRequest<{ access: string; refresh: string }>(endpoints.authLogin, {
      method: 'POST',
      body: payload,
    })
  },

  async register(payload: { name: string; email: string; phone: string; password: string }) {
    if (!isApiConfigured) {
      await delay(700)
      return { ok: true }
    }
    return apiRequest<{ ok: boolean }>(endpoints.authRegister, { method: 'POST', body: payload })
  },
}
