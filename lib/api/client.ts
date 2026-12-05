/**
 * Thin fetch wrapper for the Django REST Framework backend.
 * Configure NEXT_PUBLIC_API_BASE_URL (e.g. https://api.example.com/api/v1).
 * When it is unset, the service layer falls back to local mock data.
 */
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/$/, '') ?? ''

export const isApiConfigured = API_BASE_URL.length > 0

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public data?: unknown,
  ) {
    super(message)
    this.name = 'ApiError'
  }
}

type RequestOptions = Omit<RequestInit, 'body'> & {
  body?: unknown
  token?: string
  query?: Record<string, string | number | undefined>
}

export async function apiRequest<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const { body, token, query, headers, ...rest } = options
  const url = new URL(`${API_BASE_URL}${path.startsWith('/') ? path : `/${path}`}`)
  if (query) {
    for (const [key, value] of Object.entries(query)) {
      if (value !== undefined) url.searchParams.set(key, String(value))
    }
  }

  const isFormData = typeof FormData !== 'undefined' && body instanceof FormData

  const res = await fetch(url, {
    ...rest,
    credentials: 'include',
    headers: {
      Accept: 'application/json',
      ...(isFormData ? {} : { 'Content-Type': 'application/json' }),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...headers,
    },
    body: body === undefined ? undefined : isFormData ? (body as FormData) : JSON.stringify(body),
  })

  if (!res.ok) {
    let data: unknown
    try {
      data = await res.json()
    } catch {
      data = undefined
    }
    const detail =
      data && typeof data === 'object' && 'detail' in data ? String((data as { detail: unknown }).detail) : res.statusText
    throw new ApiError(detail, res.status, data)
  }

  if (res.status === 204) return undefined as T
  return (await res.json()) as T
}

/** DRF paginated list response shape. */
export interface Paginated<T> {
  count: number
  next: string | null
  previous: string | null
  results: T[]
}
