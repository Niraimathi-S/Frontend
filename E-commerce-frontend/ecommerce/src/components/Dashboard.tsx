import { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setCart, addToCart, removeFromCart } from '../store/cartSlice'
import type { RootState } from '../store'
import client from '../api'
import type { Product } from '../types'
import { FaUserCircle, FaShoppingCart, FaStar, FaChevronDown, FaShoppingBag } from 'react-icons/fa'
import { FaSun, FaMoon } from 'react-icons/fa'
import { useTheme } from '../contexts/ThemeContext'
import axios from 'axios'
import ReactDOM from 'react-dom';
import { Link, useNavigate } from 'react-router-dom';

function useCartCount() {
  return useSelector((state: RootState) =>
    state.cart.items.reduce((sum, item) => sum + (item.quantity || 1), 0)
  );
}

const LogoutModal = ({ onConfirm, onCancel }: { onConfirm: () => void; onCancel: () => void }) => {
  return ReactDOM.createPortal(
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white rounded p-4 shadow-lg">
        <h2 className="text-lg font-bold">Logout Confirmation</h2>
        <p>Are you sure you want to logout?</p>
        <div className="flex justify-end mt-4">
          <button onClick={onCancel} className="mr-2 px-4 py-2 bg-gray-300 rounded">Cancel</button>
          <button onClick={onConfirm} className="px-4 py-2 bg-red-500 text-white rounded">Logout</button>
        </div>
      </div>
    </div>,
    document.body
  );
};// common components

export default function Dashboard() {
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const cartItems = useSelector((state: RootState) => state.cart.items);
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [categories, setCategories] = useState<{ slug: string; name: string; url: string }[]>([])
  const [selectedCategory, setSelectedCategory] = useState<string>('')
  const [searchTerm, setSearchTerm] = useState('')
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const dispatch = useDispatch();
  const cartCount = useCartCount();

  // Add to cart handler
  const addToCartHandler = (product: Product) => {
    dispatch(addToCart({ ...product, quantity: 1 }));
  };

  // Search handler
  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && searchTerm.trim()) {
      setLoading(true)
      axios.get(`https://dummyjson.com/products/search?q=${encodeURIComponent(searchTerm.trim())}`)
        .then(res => {
          setProducts(res.data.products)
        })
        .catch(() => setError('Failed to search products'))
        .finally(() => setLoading(false))
    }
  }

  useEffect(() => {
    setLoading(true)
    const productUrl = selectedCategory
      ? `/products/category/${selectedCategory}`
      : '/products?limit=10&skip=0';
    client.get(productUrl)
      .then(res => {
        setProducts(res.data.products || res.data)
      })
      .catch(() => setError('Failed to load products'))
      .finally(() => setLoading(false))

    axios.get('https://dummyjson.com/products/categories')
      .then(res => setCategories(res.data))
      .catch(() => setCategories([]))

    // const user = JSON.parse(localStorage.getItem('user') || '{}')
    // if (user && user.id) {
    //   axios.get(`https://dummyjson.com/users/${user.id}/carts`)
    //     .then(cartRes => {
    //       const carts = cartRes.data.carts || []
    //       const cartProducts = carts.flatMap((cart: any) =>
    //         cart.products.map((p: any) => ({ ...p, quantity: p.quantity || 1 }))
    //       )
    //       dispatch(setCart(cartProducts))
    //     })
    //     .catch(() => {
    //       dispatch(setCart([]))
    //     })
    // } else {
    //   dispatch(setCart([]))
    // }
  }, [dispatch, selectedCategory])

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setShowLogoutModal(false);
    navigate('/login');
  };

  const openLogoutModal = () => {
    setDropdownOpen(false);
    setShowLogoutModal(true);
  }

  return (
    <div className="min-h-screen bg-blue-50 dark:bg-black">
      <header className="w-full bg-blue-300 text-white dark:bg-gray-900 dark:text-gray-100 px-8 py-4 flex items-center justify-between shadow-md">
        <div className="flex items-center gap-2">
          <span className="font-serif font-bold text-2xl tracking-wide dark:text-white">Shoppy.com</span>
        </div>
        <div className="flex-1 flex justify-center">
          <input
            type="text"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            onKeyDown={handleSearchKeyDown}
            placeholder="What are you looking for?"
            className="w-full max-w-lg px-4 py-2 rounded-full text-gray-700 bg-white dark:bg-gray-800 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-400 dark:focus:ring-gray-600"
          />
        </div>
        <div className="flex items-center gap-6">
          <button
            className="focus:outline-none flex items-center justify-center w-10 h-10 rounded-full border border-gray-300 bg-white dark:bg-gray-800 dark:border-gray-700 transition"
            aria-label="Toggle theme"
            onClick={toggleTheme}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? <span className="text-yellow-400"><FaSun size={22} /></span> : <span className="text-gray-700"><FaMoon size={22} /></span>}
          </button>
          <div className="relative">
            <button
              className="focus:outline-none"
              onClick={() => setDropdownOpen((open) => !open)}
              aria-label="User menu"
            >
              <FaUserCircle size={30} />
            </button>
            {dropdownOpen && (
              <div className="absolute right-0 mt-2 w-40 bg-white rounded shadow-lg z-10 text-gray-800">
                <ul className="py-2">
                  <li className="px-4 py-2 hover:bg-indigo-50 cursor-pointer">Profile</li>
                  <li className="px-4 py-2 hover:bg-indigo-50 cursor-pointer">Orders</li>
                  <li className="px-4 py-2 hover:bg-indigo-50 cursor-pointer">Wishlists</li>
                  <li className="px-4 py-2 hover:bg-indigo-50 cursor-pointer">Addresses</li>
                  <li
                    className="px-4 py-2 hover:bg-indigo-100 text-red-600 cursor-pointer"
                    onClick={openLogoutModal}
                  >
                    Logout
                  </li>
                </ul>
              </div>
            )}
          </div>
          <Link to="/cart" className="relative flex items-center">
            <FaShoppingCart size={24} />
            <span className="absolute -top-2 -right-3 bg-green-400 text-white rounded-full px-2 text-xs font-bold">
              {cartCount}
            </span>
          </Link>
        </div>
      </header>
      <main className="p-8 dark:bg-black">
        <div className="flex justify-end mb-4">
          <div className="relative">
            <select
              className="appearance-none border border-gray-300 dark:border-gray-700 rounded-full px-4 py-2 pr-8 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 font-medium focus:outline-none focus:ring-2 focus:ring-yellow-400 dark:focus:ring-gray-600"
              style={{ boxShadow: '0 0 0 2px #FFD600' }}
              value={selectedCategory}
              onChange={e => setSelectedCategory(e.target.value)}
            >
              <option value="">Filter by</option>
              {categories.map(cat => (
                <option key={cat.slug} value={cat.slug}>{cat.name}</option>
              ))}
            </select>
            <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500 dark:text-gray-400">
              <FaChevronDown size={16} />
            </span>
          </div>
        </div>
        <h1 className="text-2xl font-semibold text-indigo-500 dark:text-white mb-4">Welcome to Shoppy.com!</h1>
        <p className="text-gray-700 dark:text-gray-300 mb-6">Start searching for products or explore your orders, wishlists, and more.</p>
        {loading && <div className="text-center text-gray-500 dark:text-gray-400">Loading products...</div>}
        {error && <div className="text-center text-red-500 dark:text-red-400">{error}</div>}
        {!loading && !error && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
            {products.map(product => {
              const cartProduct = cartItems.find(item => item.id === product.id);
              return (
                <div key={product.id} className="bg-white dark:bg-gray-900 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 p-0 flex flex-col overflow-hidden">
                  <div className="h-35 bg-white dark:bg-gray-800 flex items-center justify-center">
                    {product.thumbnail ? (
                      <img src={product.thumbnail} alt={product.title} className="h-40 object-contain" />
                    ) : (
                      <span className="text-gray-400"><FaShoppingBag size={80} /></span>
                    )}
                  </div>
                  <div className="px-4 pt-2 pb-4 flex flex-col flex-1">
                    <h2 className="font-bold text-md mb-1 uppercase text-gray-800 dark:text-gray-100 tracking-tight leading-tight">{product.brand}</h2>
                    <div className="font-normal text-sm text-gray-700 dark:text-gray-300 mb-1 truncate" title={product.title}>{product.title}</div>
                    <div className="text-xs text-gray-600 dark:text-gray-400 mb-1 truncate" title={product.description}>{product.description}</div>
                    <div className="flex items-center gap-1 text-xs mb-1">
                      <span className="font-semibold text-gray-800 dark:text-gray-100">{product.rating}</span>
                      <span className="text-yellow-500"><FaStar size={12} /></span>
                      <span className="text-gray-500 dark:text-gray-400">({product.reviews?.length ?? 0})</span>
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">200+ bought in past month</div>
                    <div className="inline-block bg-red-600 text-white dark:bg-red-700 dark:text-gray-100 text-xs font-semibold px-2 py-1 rounded mb-1 w-fit">Limited time deal</div>
                    <div className="flex items-end gap-2 mb-1">
                      <span className="text-2xl font-bold text-gray-800 dark:text-gray-100">₹{product.price}</span>
                      {/* <span className="line-through text-gray-500 dark:text-gray-400 text-xs">M.R.P: ₹{Math.round(product.price * 58)}</span> */}
                      <span className="text-green-700 dark:text-green-400 text-xs font-semibold">({product.discountPercentage}% off)</span>
                    </div>
                    <div className="inline-block bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-300 text-xs font-semibold px-2 py-1 rounded mb-1">Save 2% <span className="font-normal">with coupon</span></div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs text-gray-700 dark:text-gray-300">FREE delivery <span className="font-bold">Tue, 9 Dec</span></span>
                    </div>
                    {cartProduct ? (
                      <div className="flex items-center justify-center gap-2 mt-2">
                        <button
                          className="px-3 py-1 text-xl font-bold text-gray-700 bg-white border-none focus:outline-none"
                          style={{ borderRadius: '999px', border: '2px solid #FFD600', background: 'white' }}
                          onClick={() => dispatch(removeFromCart(product.id))}
                        >
                          -
                        </button>
                        <span className="px-4 py-1 text-xl font-bold text-gray-800 dark:text-gray-100" style={{ borderRadius: '999px', border: '2px solid #FFD600', background: theme === 'dark' ? '#222' : 'white' }}>
                          {cartProduct.quantity}
                        </span>
                        <button
                          className="px-3 py-1 text-xl font-bold text-gray-700 bg-white border-none focus:outline-none"
                          style={{ borderRadius: '999px', border: '2px solid #FFD600', background: 'white' }}
                          onClick={() => dispatch(addToCart({ ...product, quantity: 1 }))}
                        >
                          +
                        </button>
                      </div>
                    ) : (
                      <button
                        className="mt-2 w-full bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-semibold py-2 rounded-full transition"
                        onClick={() => addToCartHandler(product)}
                      >
                        Add to cart
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
      {showLogoutModal && (
        <LogoutModal
          onConfirm={handleLogout}
          onCancel={() => setShowLogoutModal(false)}
        />
      )}
    </div>
  )
}
