export type ServiceCategory = 'makeup' | 'hair' | 'saree'

export interface Service {
  id: string
  slug: string
  category: ServiceCategory
  name: string
  description: string
  duration: string
  priceFrom: number
  image?: string
  highlights?: string[]
}

export interface BridalPackage {
  id: string
  name: string
  tagline: string
  price: number
  includes: string[]
  featured?: boolean
  image: string
}

export interface Artist {
  id: string
  name: string
  role: string
  specialty: ServiceCategory[]
  experience: string
  bio: string
  image: string
  rating: number
  bridesStyled: number
}

export interface Testimonial {
  id: string
  name: string
  event: string
  quote: string
  rating: number
}

export interface GalleryItem {
  id: string
  title: string
  category: ServiceCategory | 'bridal'
  image: string
}

/** The full client journey, in order. */
export const BOOKING_STAGES = [
  'New Enquiry',
  'Consultation',
  'Client Profile',
  'Service Selection',
  'Quotation',
  'Advance Payment',
  'Booking Confirmation',
  'Trial',
  'Final Approval',
  'Service Day',
  'Final Payment',
  'Completed',
  'Feedback',
] as const

export type BookingStage = (typeof BOOKING_STAGES)[number]

export type PaymentStatus = 'Paid' | 'Partial' | 'Pending' | 'Overdue' | 'Refunded'

export interface Booking {
  id: string
  clientName: string
  clientEmail: string
  phone: string
  event: string
  eventDate: string
  time: string
  venue: string
  services: string[]
  packageName: string
  artistName: string
  stage: BookingStage
  total: number
  paid: number
  paymentStatus: PaymentStatus
}

export interface Client {
  id: string
  name: string
  email: string
  phone: string
  city: string
  bookings: number
  lifetimeValue: number
  lastStage: BookingStage
  joined: string
}

export interface Payment {
  id: string
  invoice: string
  clientName: string
  description: string
  date: string
  amount: number
  method: string
  status: PaymentStatus
}

export interface Notification {
  id: string
  title: string
  body: string
  time: string
  unread: boolean
}

export interface ClientPreferences {
  skinType: string
  makeupStyle: string
  makeupNotes: string
  hairStyle: string
  hairNotes: string
  drapeStyle: string
  drapeNotes: string
  allergies: string
}

export interface ArtistAppointment {
  id: string
  bookingId: string
  clientName: string
  time: string
  type: 'Service Day' | 'Trial' | 'Consultation'
  services: string[]
  venue: string
  status: 'Scheduled' | 'In Progress' | 'Completed'
  preferences: ClientPreferences
  references: string[]
  checklist: { label: string; done: boolean }[]
}

export type UserRole = 'customer' | 'admin' | 'artist'
