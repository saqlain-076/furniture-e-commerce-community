# FurniStore - Modern Furniture E-commerce

A modern, responsive furniture e-commerce website built with Next.js 14, TypeScript, and Tailwind CSS.

## Features

- 🏠 **Modern Design**: Clean, contemporary UI with beautiful typography
- 📱 **Responsive**: Fully responsive design that works on all devices
- 🛒 **Shopping Cart**: Add items to cart with quantity management
- 🔍 **Product Filtering**: Filter products by category
- 📄 **Product Details**: Detailed product pages with related items
- 🎨 **Professional UI**: Premium design with smooth animations
- ⚡ **Fast Performance**: Built with Next.js 14 for optimal performance
- 🌐 **SEO Friendly**: Optimized for search engines

## Tech Stack

- **Framework**: Next.js 14 (React 18)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Images**: Next.js Image optimization
- **State Management**: React Context API

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```

3. **Open [http://localhost:3000](http://localhost:3000) in your browser**

## Project Structure

```
furniture-ecommerce/
├── app/                    # Next.js app directory
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Homepage
│   ├── products/          # Products pages
│   ├── categories/        # Categories page
│   ├── about/             # About page
│   └── contact/           # Contact page
├── components/            # Reusable components
│   ├── Header.tsx         # Navigation header
│   ├── Footer.tsx         # Site footer
│   ├── ProductCard.tsx    # Product card component
│   ├── ProductGrid.tsx    # Product grid with filters
│   └── CartSidebar.tsx    # Shopping cart sidebar
├── context/               # React context providers
│   └── CartContext.tsx    # Shopping cart state management
├── data/                  # Static data
│   └── products.ts        # Product data and categories
└── public/               # Static assets
```

## Pages

- **Homepage** (`/`) - Hero section, featured products, and company highlights
- **Products** (`/products`) - Full product catalog with category filtering
- **Product Detail** (`/products/[id]`) - Individual product pages with add to cart
- **Categories** (`/categories`) - Browse products by category
- **About** (`/about`) - Company story, values, and team
- **Contact** (`/contact`) - Contact form and business information

## Deployment

### Deploy on Vercel (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Deploy automatically

### Deploy on Netlify

1. Build the project: `npm run build`
2. Upload the `out` folder to Netlify
3. Configure redirects for client-side routing

### Deploy on other platforms

The project exports as static files and can be deployed on any static hosting service.

## Customization

### Colors
Update the color scheme in `tailwind.config.js`:
```js
colors: {
  primary: {
    // Your custom colors
  }
}
```

### Products
Edit the product data in `data/products.ts` to add your own furniture items.

### Images
Replace the Unsplash images with your own product photos. Update the image URLs in the products data.

## Performance

- Images are optimized with Next.js Image component
- CSS is purged and minified with Tailwind CSS
- JavaScript is bundled and optimized by Next.js
- Static generation for fast page loads

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available under the [MIT License](LICENSE).