/**
 * Listing Detail Page
 * View a single marketplace listing
 */

import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getListing } from '@/lib/api/listings'

interface ListingPageProps {
  params: {
    id: string
  }
}

export async function generateMetadata({ params }: ListingPageProps) {
  const listing = await getListing(params.id)
  
  return {
    title: `${listing.title} | Rabot Bazaar`,
    description: listing.description.slice(0, 160)
  }
}

export default async function ListingPage({ params }: ListingPageProps) {
  const listing = await getListing(params.id).catch(() => notFound())

  const formattedPrice = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: listing.currency || 'USD'
  }).format(listing.price)

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <nav className="mb-6 text-sm text-gray-500">
        <Link href="/" className="hover:text-gray-900">Home</Link>
        <span className="mx-2">/</span>
        <Link href="/listings" className="hover:text-gray-900">Listings</Link>
        <span className="mx-2">/</span>
        <span className="text-gray-900">{listing.title}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Images */}
        <div className="space-y-4">
          <div className="aspect-square relative bg-gray-100 rounded-lg overflow-hidden">
            {listing.images?.[0] ? (
              <Image
                src={listing.images[0]}
                alt={listing.title}
                fill
                className="object-cover"
                priority
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center text-gray-400">
                <svg className="w-24 h-24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
            )}
          </div>

          {/* Thumbnail Grid */}
          {listing.images && listing.images.length > 1 && (
            <div className="grid grid-cols-4 gap-2">
              {listing.images.slice(1, 5).map((image, index) => (
                <div key={index} className="aspect-square relative bg-gray-100 rounded-lg overflow-hidden">
                  <Image
                    src={image}
                    alt={`${listing.title} - ${index + 2}`}
                    fill
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div className="space-y-6">
          {/* Title & Price */}
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{listing.title}</h1>
            <p className="mt-2 text-3xl font-bold text-blue-600">{formattedPrice}</p>
          </div>

          {/* Seller Info */}
          <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
            <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">
              {listing.seller.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <p className="font-medium text-gray-900 flex items-center gap-2">
                {listing.seller.name}
                {listing.seller.verified && (
                  <svg className="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                )}
              </p>
              <p className="text-sm text-gray-500">Verified Seller</p>
            </div>
          </div>

          {/* Details Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-500">Category</p>
              <p className="font-medium text-gray-900 capitalize">{listing.category}</p>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-500">Condition</p>
              <p className="font-medium text-gray-900 capitalize">{listing.condition}</p>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-500">Location</p>
              <p className="font-medium text-gray-900">{listing.location}</p>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-500">Listed</p>
              <p className="font-medium text-gray-900">
                {new Date(listing.createdAt).toLocaleDateString()}
              </p>
            </div>
          </div>

          {/* Description */}
          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">Description</h2>
            <p className="text-gray-600 whitespace-pre-wrap">{listing.description}</p>
          </div>

          {/* Actions */}
          <div className="flex gap-4">
            <button className="flex-1 bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
              Contact Seller
            </button>
            <button className="flex-1 border-2 border-blue-600 text-blue-600 py-3 px-6 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
              Make Offer
            </button>
          </div>

          {/* Safety Tips */}
          <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <h3 className="font-medium text-yellow-800 mb-1">Safety Tips</h3>
            <ul className="text-sm text-yellow-700 space-y-1">
              <li>• Meet in a safe, public place</li>
              <li>• Inspect the item before paying</li>
              <li>• Use secure payment methods</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
