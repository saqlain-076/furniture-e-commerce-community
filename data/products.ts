import { Product } from '@/context/CartContext'

export const products: Product[] = [
  {
    id: '1',
    name: 'Modern Scandinavian Sofa',
    price: 1299,
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500',
    category: 'Sofas',
    description: 'A comfortable and stylish 3-seater sofa with clean lines and premium fabric upholstery.',
    inStock: true
  },
  {
    id: '2',
    name: 'Oak Dining Table',
    price: 899,
    image: 'https://images.unsplash.com/photo-1549497538-303791108f95?w=500',
    category: 'Tables',
    description: 'Solid oak dining table that seats 6 people comfortably. Perfect for family gatherings.',
    inStock: true
  },
  {
    id: '3',
    name: 'Leather Accent Chair',
    price: 649,
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500',
    category: 'Chairs',
    description: 'Premium leather accent chair with steel frame. Adds sophistication to any room.',
    inStock: true
  },
  {
    id: '4',
    name: 'Minimalist Coffee Table',
    price: 399,
    image: 'https://images.unsplash.com/photo-1549497538-303791108f95?w=500',
    category: 'Tables',
    description: 'Clean, minimalist coffee table made from sustainable bamboo wood.',
    inStock: true
  },
  {
    id: '5',
    name: 'Contemporary Bookshelf',
    price: 549,
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500',
    category: 'Storage',
    description: 'Modern 5-tier bookshelf with open design. Perfect for displaying books and decor.',
    inStock: true
  },
  {
    id: '6',
    name: 'Velvet Ottoman',
    price: 299,
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500',
    category: 'Chairs',
    description: 'Luxurious velvet ottoman with hidden storage. Available in multiple colors.',
    inStock: true
  },
  {
    id: '7',
    name: 'Industrial Bar Stools',
    price: 189,
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500',
    category: 'Chairs',
    description: 'Set of 2 industrial-style bar stools with adjustable height. Steel and wood construction.',
    inStock: true
  },
  {
    id: '8',
    name: 'Platform Bed Frame',
    price: 799,
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=500',
    category: 'Bedroom',
    description: 'Modern platform bed frame with built-in nightstands. King size available.',
    inStock: true
  }
]

export const categories = [
  'All',
  'Sofas',
  'Tables', 
  'Chairs',
  'Storage',
  'Bedroom'
]