import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { categories, products } from '@/data/products'

export default function CategoriesPage() {
  const categoryData = categories.slice(1).map(category => {
    const categoryProducts = products.filter(p => p.category === category)
    const image = categoryProducts[0]?.image || 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500'
    
    return {
      name: category,
      count: categoryProducts.length,
      image
    }
  })

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 font-serif">
            Shop by Category
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Find exactly what you're looking for with our organized furniture categories.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categoryData.map((category) => (
            <Link
              key={category.name}
              href={`/products?category=${encodeURIComponent(category.name)}`}
              className="group relative overflow-hidden rounded-lg bg-white shadow-sm hover:shadow-md transition-shadow duration-200"
            >
              <div className="relative h-64">
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-300" />
              </div>
              
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="text-2xl font-bold font-serif mb-1">
                  {category.name}
                </h3>
                <p className="text-white/80">
                  {category.count} {category.count === 1 ? 'item' : 'items'}
                </p>
              </div>
            </Link>
          ))}
        </div>

        {/* All Products Link */}
        <div className="text-center mt-12">
          <Link 
            href="/products" 
            className="btn-primary inline-flex items-center text-lg px-8 py-4"
          >
            View All Products
          </Link>
        </div>
      </div>
    </div>
  )
}