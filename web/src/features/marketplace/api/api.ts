export interface Listing {
  id: string
  title: string
  description?: string
  price: number
  category?: string
  condition?: string
  imageUrl?: string
  latitude?: number | null
  longitude?: number | null
  status: 'ACTIVE' | 'ON_HOLD' | 'SOLD'
  sellerId: string
  sellerName?: string
  sellerEmail?: string
  sellerPictureUrl?: string
  createdAt: string
  updatedAt: string
}

export interface ListingsResponse {
  content: Listing[]
  totalElements: number
  totalPages: number
  size: number
  number: number
}

export interface CreateListingRequest {
  title: string
  description?: string
  price: number
  category?: string
  condition?: string
  imageUrl?: string
  status?: 'ACTIVE' | 'ON_HOLD' | 'SOLD'
  latitude?: number | null
  longitude?: number | null
}

export interface CampusConfig {
  campusName: string
  allowedEmailDomains: string[]
  brandColor: string
  supportEmail: string
  devBypassActive?: boolean
}

export interface MeUser {
  id: string
  name: string
  email: string
  pictureUrl?: string
}

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080'

class ApiClient {
  private baseUrl: string

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl
  }

  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const token = localStorage.getItem('token')
    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
        Authorization: token ? `Bearer ${token}` : '',
        ...options.headers,
      },
      credentials: 'include',
      ...options,
    })

    if (!response.ok) {
      let msg = `API Error: ${response.status} ${response.statusText}`
      try {
        const body = await response.json()
        if (body?.message) msg = body.message
      } catch {
        // keep default message
      }
      throw new Error(msg)
    }

    if (response.status === 204) return undefined as T
    return response.json()
  }

  healthCheck() {
    return this.request<{ status: string }>('/health')
  }

  getCampusConfig() {
    return this.request<CampusConfig>('/api/campus/config')
  }

  getListings(params: { page?: number; size?: number; q?: string; category?: string } = {}) {
    const sp = new URLSearchParams()
    if (params.page !== undefined) sp.set('page', String(params.page))
    if (params.size !== undefined) sp.set('size', String(params.size))
    if (params.q) sp.set('q', params.q)
    if (params.category) sp.set('category', params.category)
    const qs = sp.toString()
    return this.request<ListingsResponse>(`/api/listings${qs ? `?${qs}` : ''}`)
  }

  getListing(id: string) {
    return this.request<Listing>(`/api/listings/${id}`)
  }

  createListing(payload: CreateListingRequest) {
    return this.request<Listing>('/api/listings', {
      method: 'POST',
      body: JSON.stringify(payload),
    })
  }

  updateListing(id: string, payload: CreateListingRequest) {
    return this.request<Listing>(`/api/listings/${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    })
  }

  deleteListing(id: string) {
    return this.request<void>(`/api/listings/${id}`, { method: 'DELETE' })
  }

  getMe() {
    return this.request<MeUser>('/api/users/me')
  }
}

export const apiClient = new ApiClient(API_BASE_URL)
