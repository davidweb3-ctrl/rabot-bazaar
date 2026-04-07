/**
 * ListingCard Component
 * Display a single marketplace listing
 */

import Image from 'next/image'
import Link from 'next/link'
import { Listing } from '@/lib/api/listings'

interface ListingCardProps {
  listing: Listing
}

export function ListingCard({ listing }: ListingCardProps) {
  const formattedPrice = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: listing.currency || 'USD'
  }).format(listing.price)

  return (
    <Link
      href={`/listings/${listing.id}`}
      className="group block bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow border border-gray-200 overflow-hidden"
    >
      {/* Image */}
      <div className="relative aspect-square bg-gray-100">
        {listing.images?.[0] ? (
          <Image
            src={listing.images[0]}
            alt={listing.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-gray-400">
            <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
        )}
        
        {/* Status Badge */}
        {listing.status !== 'active' && (
          <div className="absolute top-2 left-2 px-2 py-1 text-xs font-medium rounded bg-gray-900 text-white">
            {listing.status === 'sold' ? 'Sold' : 'Reserved'}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-semibold text-gray-900 line-clamp-2 group-hover:text-blue-600 transition-colors">
          {listing.title}
        </h3>
        
        <p className="mt-1 text-lg font-bold text-gray-900">
          {formattedPrice}
        </p>

        <div className="mt-2 flex items-center justify-between text-sm text-gray-500">
          <span>{listing.category}</span>
          <span className="capitalize">{listing.condition}</span>
        </div>

        <div className="mt-2 flex items-center gap-2">
          <span className="text-sm text-gray-600">{listing.seller.name}</span>
          {listing.seller.verified && (
            <svg className="w-4 h-4 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
          )}
        </div>

        <p className="mt-1 text-xs text-gray-400">
          {listing.location}
        </p>
      </div>
    </Link>
  )
}
