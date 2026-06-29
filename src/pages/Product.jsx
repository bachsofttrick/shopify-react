import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getProductByHandle, isShopifyConfigured } from '../lib/shopify'
import { getMockProductByHandle } from '../lib/mockData'
import { useCart } from '../context/CartContext'

function formatPrice(price) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: price.currencyCode,
  }).format(price.amount)
}

function Product() {
  const { handle } = useParams()
  const { addItem } = useCart()

  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [selectedVariantId, setSelectedVariantId] = useState(null)
  const [added, setAdded] = useState(false)

  useEffect(() => {
    async function fetchProduct() {
      setLoading(true)
      setAdded(false)
      let data
      if (isShopifyConfigured()) {
        data = await getProductByHandle(handle)
      } else {
        data = getMockProductByHandle(handle)
      }
      setProduct(data)
      // default to first variant
      if (data) {
        const firstVariant = data.variants?.edges?.[0]?.node
        setSelectedVariantId(firstVariant?.id ?? null)
      }
      setLoading(false)
    }
    fetchProduct()
  }, [handle])

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24 text-gray-400">
        Loading product...
      </div>
    )
  }

  if (!product) {
    return (
      <div className="flex flex-col items-center justify-center py-24 gap-3">
        <p className="text-gray-500 text-lg">Product not found.</p>
        <Link to="/" className="text-sm text-blue-600 hover:underline">
          Back to products
        </Link>
      </div>
    )
  }

  const variants = product.variants?.edges?.map((e) => e.node) ?? []
  const selectedVariant = variants.find((v) => v.id === selectedVariantId) ?? variants[0]
  const image = product.featuredImage

  function handleAddToCart() {
    if (!selectedVariant) return
    addItem({
      variantId: selectedVariant.id,
      handle: product.handle,
      title: product.title,
      image: image?.url ?? '',
      price: parseFloat(selectedVariant.price.amount),
      quantity: 1,
    })
    setAdded(true)
    // reset confirmation after 2 seconds
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <div>
      <Link to="/" className="text-sm text-blue-600 hover:underline mb-6 inline-block">
        &larr; Back to products
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-4">
        {/* Image */}
        <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden">
          {image ? (
            <img
              src={image.url}
              alt={image.altText ?? product.title}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-400 text-sm">
              No image
            </div>
          )}
        </div>

        {/* Details */}
        <div className="flex flex-col gap-4">
          <h1 className="text-2xl font-bold text-gray-800">{product.title}</h1>

          {selectedVariant && (
            <p className="text-xl font-semibold text-gray-700">
              {formatPrice(selectedVariant.price)}
            </p>
          )}

          {product.description && (
            <p className="text-gray-600 text-sm leading-relaxed">{product.description}</p>
          )}

          {/* Variant selector -- only shown when there are multiple variants */}
          {variants.length > 1 && (
            <div className="flex flex-col gap-1">
              <label htmlFor="variant-select" className="text-sm font-medium text-gray-700">
                Option
              </label>
              <select
                id="variant-select"
                value={selectedVariantId ?? ''}
                onChange={(e) => setSelectedVariantId(e.target.value)}
                className="border border-gray-300 rounded px-3 py-2 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full max-w-xs"
              >
                {variants.map((v) => (
                  <option key={v.id} value={v.id} disabled={v.quantityAvailable === 0}>
                    {v.title}{v.quantityAvailable === 0 ? ' -- Out of stock' : ''}
                  </option>
                ))}
              </select>
            </div>
          )}

          <button
            onClick={handleAddToCart}
            disabled={!selectedVariant || selectedVariant.quantityAvailable === 0}
            className="mt-2 w-full max-w-xs bg-gray-900 text-white text-sm font-medium py-3 px-6 rounded hover:bg-gray-700 transition-colors duration-150 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {added
              ? 'Added to cart!'
              : selectedVariant?.quantityAvailable === 0
              ? 'Out of stock'
              : 'Add to cart'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default Product
