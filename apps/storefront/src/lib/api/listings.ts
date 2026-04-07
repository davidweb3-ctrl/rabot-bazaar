/**
 * Listings API
 * Core marketplace listing operations
 */

export interface Listing {
  id: string
  title: string
  description: string
  price: number
  currency: string
  category: string
  condition: 'new' | 'used' | 'refurbished'
  location: string
  seller: {
    id: string
    name: string
    verified: boolean
  }
  images: string[]
  createdAt: string
  status: 'active' | 'sold' | 'reserved'
}

export interface CreateListingInput {
  title: string
  description: string
  price: number
  category: string
  condition: 'new' | 'used' | 'refurbished'
  location: string
  images?: string[]
}

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'

export async function getListings(filters?: {
  category?: string
  status?: string
  seller?: string
  minPrice?: number
  maxPrice?: number
}): Promise<Listing[]> {
  const params = new URLSearchParams()
  if (filters?.category) params.set('category', filters.category)
  if (filters?.status) params.set('status', filters.status)
  if (filters?.seller) params.set('seller', filters.seller)
  if (filters?.minPrice) params.set('minPrice', filters.minPrice.toString())
  if (filters?.maxPrice) params.set('maxPrice', filters.maxPrice.toString())

  const res = await fetch(`${API_BASE}/api/listings?${params}`)
  if (!res.ok) throw new Error('Failed to fetch listings')
  return res.json()
}

export async function getListing(id: string): Promise<Listing> {
  const res = await fetch(`${API_BASE}/api/listings/${id}`)
  if (!res.ok) throw new Error('Failed to fetch listing')
  return res.json()
}

export async function createListing(
  input: CreateListingInput,
  token: string
): Promise<Listing> {
  const res = await fetch(`${API_BASE}/api/listings`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify(input)
  })
  if (!res.ok) throw new Error('Failed to create listing')
  return res.json()
}

export async function updateListing(
  id: string,
  input: Partial<CreateListingInput>,
  token: string
): Promise<Listing> {
  const res = await fetch(`${API_BASE}/api/listings/${id}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify(input)
  })
  if (!res.ok) throw new Error('Failed to update listing')
  return res.json()
}

export async function deleteListing(id: string, token: string): Promise<void> {
  const res = await fetch(`${API_BASE}/api/listings/${id}`, {
    method: 'DELETE',
    headers: {
      'Authorization': `Bearer ${token}`
    }
  })
  if (!res.ok) throw new Error('Failed to delete listing')
}
