import React from 'react'
import ProductGrid from '@/components/ProductGrid'
import { products } from '@/data/products'

export default function ProductsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 font-serif">
            Our Collection
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explore our complete range of premium furniture designed to elevate your living space.
          </p>
        </div>

        {/* Products */}
        <ProductGrid products={products} />
      </div>
    </div>
  )
}