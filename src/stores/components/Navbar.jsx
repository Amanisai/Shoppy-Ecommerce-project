import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'

import { useCart } from '../context/CartContext'
import CartSummary from './CartSummary'
import '../../cart-styles.css'

const Navbar = () => {
  const { cartItems } = useCart()
  const navigate = useNavigate()
  const [user, setUser] = useState(null)
  const [showUserMenu, setShowUserMenu] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    // Check if user is logged in
    const checkUserLogin = () => {
      const isLoggedIn = localStorage.getItem('isLoggedIn')
      if (isLoggedIn === 'true') {
        const userData = JSON.parse(localStorage.getItem('user'))
        setUser(userData)
      }
    }

    checkUserLogin()

    // Listen for login events
    window.addEventListener('userLoggedIn', checkUserLogin)
    return () => window.removeEventListener('userLoggedIn', checkUserLogin)
  }, [])

  const handleSignIn = () => {
    navigate('/login')
  }

  const handleSignOut = () => {
    localStorage.removeItem('user')
    localStorage.removeItem('isLoggedIn')
    setUser(null)
    setShowUserMenu(false)
    window.dispatchEvent(new Event('userLoggedOut'))
  }

  const handleSearch = (e) => {
    if (e.key === 'Enter' && searchQuery.trim()) {
      // Store search query and navigate to home
      localStorage.setItem('searchQuery', searchQuery.trim())
      navigate('/')
      setSearchQuery('')
    }
  }

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value)
  }

  return (
    <header className="navbar-section">
      <div className="navSection">
        <Link to='/' className="brand-link custom-link" aria-label="Shoppy home">
          <span className="brand-mark">S</span>
          <span className="brand-copy">
            <span className="brand-tag">Shop Smart, Shop Best</span>
            <span className="title">
              <h2>Shoppy</h2>
            </span>
          </span>
        </Link>

        <label className="search" aria-label="Search products">
          <span className="search-label">Search fresh deals, brands, categories</span>
          <input 
            type="text" 
            placeholder="Search for products, offers, and brands"
            value={searchQuery}
            onChange={handleSearchChange}
            onKeyPress={handleSearch}
          />
        </label>

        <div className="user">
          {user ? (
            <div className="user-profile-container">
              <button
                type="button"
                className="user-profile-btn"
                onClick={() => setShowUserMenu(!showUserMenu)}
                aria-label="User menu"
              >
                <img src={user.avatar} alt={user.name} className="user-avatar" />
                <span className="user-name">{user.name}</span>
              </button>
              {showUserMenu && (
                <div className="user-dropdown-menu">
                  <div className="dropdown-header">
                    <p className="dropdown-name">{user.name}</p>
                    <p className="dropdown-email">{user.email}</p>
                  </div>
                  <hr />
                  <Link to="/cart" className="dropdown-item custom-link">
                    📦 My Orders
                  </Link>
                  <Link to="/cart" className="dropdown-item custom-link">
                    ❤️ Wishlist
                  </Link>
                  <Link to="#" className="dropdown-item custom-link">
                    ⚙️ Account Settings
                  </Link>
                  <hr />
                  <button
                    type="button"
                    className="dropdown-item logout-btn"
                    onClick={handleSignOut}
                  >
                    🚪 Sign Out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button type="button" className="sign-btn" onClick={handleSignIn}>
              Sign In
            </button>
          )}
          <Link to='/cart' className="cart custom-link">
            <span className="cart-icon-navbar">🛒</span>
            <span className="cart-count">{cartItems.length} items</span>
            <span className="cart-price">₹{cartItems.reduce((sum, item) => sum + (Number(item.price) || 0), 0)}</span>
            <span className="cart-btn-label">Cart</span>
          </Link>
        </div>
      </div>

      {/* Cart Summary Component - Shipping Banner */}
      <CartSummary />

      <nav className="subMenu" aria-label="Primary categories">
        <ul>
          <li><Link to="/mobiles" className="custom-link">Mobiles</Link></li>
          <li><Link to="/computers" className="custom-link">Computers</Link></li>
          <li><Link to="/watch" className="custom-link">Watches</Link></li>
          <li><Link to="/men" className="custom-link">Mens Wear</Link></li>
          <li><Link to="/woman" className="custom-link">Woman Wear</Link></li>
          <li><Link to="/furniture" className="custom-link">Furniture</Link></li>
          <li><Link to="/kitchen" className="custom-link">Kitchen</Link></li>
          <li><Link to="/fridge" className="custom-link">Fridge</Link></li>
          <li><Link to="/ac" className="custom-link">AC</Link></li>
        </ul>
      </nav>
    </header>
  )
}

export default Navbar
