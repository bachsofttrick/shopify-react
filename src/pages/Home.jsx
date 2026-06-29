import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getProducts, isShopifyConfigured } from '../lib/shopify'
import { getMockProducts } from '../lib/mockData'

function formatPrice(variant) {
  const edge = variant?.edges?.[0]?.node
  if (!edge) return ''
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: edge.price.currencyCode,
  }).format(edge.price.amount)
}

function ProductCard({ product }) {
  const image = product.featuredImage
  const price = formatPrice(product.variants)

  return (
    <Link
      to={`/products/${product.handle}`}
      className="group flex flex-col rounded-lg overflow-hidden border border-gray-200 hover:shadow-md transition-shadow duration-200"
    >
      <div className="aspect-square bg-gray-100 overflow-hidden">
        {image ? (
          <img
            src={image.url}
            alt={image.altText ?? product.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400 text-sm">
            No image
          </div>
        )}
      </div>
      <div className="p-4 flex flex-col gap-1">
        <h2 className="text-gray-800 font-medium text-sm leading-snug line-clamp-2">
          {product.title}
        </h2>
        {price && (
          <p className="text-gray-600 text-sm font-semibold">{price}</p>
        )}
      </div>
    </Link>
  )
}

function Home() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchProducts() {
      if (isShopifyConfigured()) {
        const data = await getProducts(12)
        setProducts(data)
      } else {
        setProducts(getMockProducts())
      }
      setLoading(false)
    }
    fetchProducts()
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24 text-gray-400">
        Loading products...
      </div>
    )
  }

  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 gap-2">
        <p className="text-gray-500 text-lg">No products found.</p>
        <p className="text-gray-400 text-sm">Check your Shopify credentials or add products to your store.</p>
      </div>
    )
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Products</h1>
      {!isShopifyConfigured() && (
        <p className="mb-4 text-sm text-amber-600 bg-amber-50 border border-amber-200 rounded px-3 py-2">
          Shopify credentials not configured -- showing demo products.
        </p>
      )}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}

export default Home
