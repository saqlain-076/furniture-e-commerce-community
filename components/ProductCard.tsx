'use client'

import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ShoppingCart, Heart } from 'lucide-react'
import { Product } from '@/context/CartContext'
import { useCart } from '@/context/CartContext'

interface ProductCardProps {
  product: Product
}

const ProductCard = ({ product }: ProductCardProps) => {
  const { dispatch } = useCart()

  const addToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    dispatch({ type: 'ADD_ITEM', payload: product })
  }

  return (
    <div className="group bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden">
      <Link href={`/products/${product.id}`}>
        <div className="relative overflow-hidden">
          <Image
            src={product.image}
            alt={product.name}
            width={400}
            height={300}
            className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute top-4 right-4">
            <button className="p-2 bg-white/80 hover:bg-white rounded-full shadow-sm transition-colors">
              <Heart size={16} className="text-gray-600 hover:text-red-500" />
            </button>
          </div>
        </div>
      </Link>

      <div className="p-6">
        <div className="mb-2">
          <span className="text-sm text-primary-600 font-medium">
            {product.category}
          </span>
        </div>
        
        <Link href={`/products/${product.id}`}>
          <h3 className="font-semibold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
            {product.name}
          </h3>
        </Link>
        
        <p className="text-gray-600 text-sm mb-4 overflow-hidden" style={{display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical'}}>
          {product.description}
        </p>

        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <span className="text-2xl font-bold text-gray-900">
              ${product.price}
            </span>
            {product.inStock ? (
              <span className="ml-2 text-sm text-green-600 font-medium">
                In Stock
              </span>
            ) : (
              <span className="ml-2 text-sm text-red-600 font-medium">
                Out of Stock
              </span>
            )}
          </div>
          
          <button
            onClick={addToCart}
            disabled={!product.inStock}
            className="p-2 bg-primary-600 hover:bg-primary-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white rounded-lg transition-colors"
          >
            <ShoppingCart size={18} />
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductCard