import { Link } from 'react-router-dom'
import { Outlet } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'

function Layout() {
  const { totalQuantity: cartCount } = useCart()
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link to="/" className="text-xl font-bold text-indigo-600 tracking-tight">
            My Store
          </Link>
          <nav className="flex items-center gap-6 text-sm font-medium text-gray-600">
            <Link to="/" className="hover:text-indigo-600 transition-colors">
              Products
            </Link>
            <Link to="/cart" className="relative hover:text-indigo-600 transition-colors">
              Cart
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-3 bg-indigo-600 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-1 max-w-5xl mx-auto w-full px-4 py-8">
        <Outlet />
      </main>

      <footer className="bg-white border-t border-gray-200 text-center text-sm text-gray-400 py-4">
        &copy; {new Date().getFullYear()} My Store. All rights reserved.
      </footer>
    </div>
  )
}

export default Layout
