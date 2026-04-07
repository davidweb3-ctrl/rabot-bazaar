//**
 * Listings Page
 * Browse all marketplace listings
 */

import { Suspense } from 'react'
import { ListingGrid } from '@/components/listings/ListingGrid'
import { getListings } from '@/lib/api/listings'

export const metadata = {
  title: 'Browse Listings | Rabot Bazaar',
  description: 'Discover unique items from sellers around the world'
}

interface ListingsPageProps {
  searchParams: {
    category?: string
    status?: string
    minPrice?: string
    maxPrice?: string
  }
}

async function ListingsContent({ searchParams }: ListingsPageProps) {
  const filters = {
    category: searchParams.category,
    status: searchParams.status || 'active',
    minPrice: searchParams.minPrice ? parseFloat(searchParams.minPrice) : undefined,
    maxPrice: searchParams.maxPrice ? parseFloat(searchParams.maxPrice) : undefined
  }

  const listings = await getListings(filters)

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Browse Listings
        </h1>
        <p className="mt-2 text-gray-600">
          Discover unique items from sellers around the world
        </p>
      </div>

      {/* Filters */}
      <div className="mb-6 flex flex-wrap gap-4">
        <select 
          name="category"
          className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          defaultValue={searchParams.category || ''}
        >
          <option value="">All Categories</option>
          <option value="electronics">Electronics</option>
          <option value="fashion">Fashion</option>
          <option value="home">Home & Garden</option>
          <option value="sports">Sports</option>
          <option value="collectibles">Collectibles</option>
          <option value="other">Other</option>
        </select>

        <select 
          name="sort"
          className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        >
          <option value="newest">Newest First</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
        </select>
      </div>

      {/* Listings Grid */}
      <ListingGrid listings={listings} />
    </div>
  )
}

export default function ListingsPage(props: ListingsPageProps) {
  return (
    <Suspense fallback={<ListingGrid listings={[]} loading />}>
      <ListingsContent {...props} />
    </Suspense>
  )
}
