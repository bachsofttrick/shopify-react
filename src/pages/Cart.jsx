import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { createCart, addToCart, isShopifyConfigured } from '../lib/shopify'

function CartLineItem({ item, onUpdateQuantity, onRemove }) {
  return (
    <div className="flex gap-4 py-6 border-b border-gray-200 last:border-b-0">
      {item.image && (
        <img
          src={item.image}
          alt={item.title}
          className="w-24 h-24 object-cover rounded-md flex-shrink-0"
        />
      )}
      <div className="flex flex-1 flex-col gap-2">
        <div className="flex justify-between items-start">
          <Link
            to={`/products/${item.handle}`}
            className="font-medium text-gray-800 hover:text-indigo-600 transition-colors"
          >
            {item.title}
          </Link>
          <button
            onClick={() => onRemove(item.variantId)}
            className="text-gray-400 hover:text-red-500 transition-colors text-sm ml-4"
            aria-label="Remove item"
          >
            Remove
          </button>
        </div>
        <p className="text-gray-500 text-sm">
          ${parseFloat(item.price).toFixed(2)} each
        </p>
        <div className="flex items-center gap-3 mt-auto">
          <button
            onClick={() => onUpdateQuantity(item.variantId, item.quantity - 1)}
            className="w-8 h-8 flex items-center justify-center rounded-full border border-gray-300 text-gray-600 hover:border-indigo-500 hover:text-indigo-600 transition-colors"
            aria-label="Decrease quantity"
          >
            -
          </button>
          <span className="w-6 text-center font-medium text-gray-800">
            {item.quantity}
          </span>
          <button
            onClick={() => onUpdateQuantity(item.variantId, item.quantity + 1)}
            className="w-8 h-8 flex items-center justify-center rounded-full border border-gray-300 text-gray-600 hover:border-indigo-500 hover:text-indigo-600 transition-colors"
            aria-label="Increase quantity"
          >
            +
          </button>
          <span className="ml-auto font-medium text-gray-800">
            ${(parseFloat(item.price) * item.quantity).toFixed(2)}
          </span>
        </div>
      </div>
    </div>
  )
}

function Cart() {
  const { items, removeItem, updateQuantity, totalPrice } = useCart()
  const [isCheckingOut, setIsCheckingOut] = useState(false)
  const [checkoutError, setCheckoutError] = useState(null)
  const configured = isShopifyConfigured()

  async function handleCheckout() {
    setIsCheckingOut(true)
    setCheckoutError(null)

    try {
      const cart = await createCart()
      if (!cart) {
        setCheckoutError('Failed to create cart. Please try again.')
        return
      }

      const lines = items.map((item) => ({
        merchandiseId: item.variantId,
        quantity: item.quantity,
      }))

      const updatedCart = await addToCart(cart.id, lines)
      if (!updatedCart?.checkoutUrl) {
        setCheckoutError('Failed to prepare checkout. Please try again.')
        return
      }

      window.location.href = updatedCart.checkoutUrl
    } catch {
      setCheckoutError('An unexpected error occurred. Please try again.')
    } finally {
      setIsCheckingOut(false)
    }
  }

  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">Your Cart</h1>
        <p className="text-gray-500 mb-8">Your cart is empty.</p>
        <Link
          to="/"
          className="inline-block bg-indigo-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-indigo-700 transition-colors"
        >
          Continue Shopping
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Your Cart</h1>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        {items.map((item) => (
          <CartLineItem
            key={item.variantId}
            item={item}
            onUpdateQuantity={updateQuantity}
            onRemove={removeItem}
          />
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex justify-between items-center mb-6">
          <span className="text-lg font-medium text-gray-700">Subtotal</span>
          <span className="text-2xl font-bold text-gray-800">
            ${totalPrice.toFixed(2)}
          </span>
        </div>

        {!configured && (
          <p className="text-sm text-amber-700 bg-amber-50 border border-amber-200 rounded-lg px-4 py-3 mb-4">
            Shopify credentials are not configured. Set{' '}
            <code className="font-mono text-xs">VITE_SHOPIFY_DOMAIN</code> and{' '}
            <code className="font-mono text-xs">VITE_SHOPIFY_STOREFRONT_TOKEN</code>{' '}
            in your <code className="font-mono text-xs">.env</code> file to enable checkout.
          </p>
        )}

        {checkoutError && (
          <p className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-4 py-3 mb-4">
            {checkoutError}
          </p>
        )}

        <button
          onClick={handleCheckout}
          disabled={!configured || isCheckingOut}
          className="w-full bg-indigo-600 text-white py-3 rounded-lg font-medium hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isCheckingOut ? 'Redirecting to checkout...' : 'Checkout'}
        </button>

        <Link
          to="/"
          className="block text-center mt-4 text-indigo-600 hover:text-indigo-800 text-sm transition-colors"
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  )
}

export default Cart
