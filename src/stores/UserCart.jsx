
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from './context/CartContext'
import Navbar from './components/Navbar'

const UserCart = () => {
  const { cartItems, removeFromCart, clearCart } = useCart()
  const navigate = useNavigate()
  const [quantities, setQuantities] = useState({})
  const [paymentMethod, setPaymentMethod] = useState('credit-card')
  const [paymentSuccess, setPaymentSuccess] = useState(false)
  const [paymentLoading, setPaymentLoading] = useState(false)

  // Initialize quantities
  React.useEffect(() => {
    const initialQuantities = {}
    cartItems.forEach((item) => {
      initialQuantities[item.id] = 1
    })
    setQuantities(initialQuantities)
  }, [cartItems])

  const updateQuantity = (itemId, newQuantity) => {
    if (newQuantity > 0) {
      setQuantities((prev) => ({
        ...prev,
        [itemId]: newQuantity,
      }))
    }
  }

  const calculateItemSubtotal = (price, quantity) => {
    return (Number(price) || 0) * (quantity || 1)
  }

  const calculateCartTotal = () => {
    return cartItems.reduce((total, item) => {
      return total + calculateItemSubtotal(item.price, quantities[item.id] || 1)
    }, 0)
  }

  const deliveryCharge = calculateCartTotal() > 500 ? 0 : 50
  const discount = Math.floor(calculateCartTotal() * 0.05)
  const finalTotal = calculateCartTotal() + deliveryCharge - discount
  const totalItems = Object.values(quantities).reduce((sum, qty) => sum + qty, 0)

  const formatPrice = (value) => {
    const num = Number(value) || 0
    return `₹${num.toFixed(0)}`
  }

  const handleCheckout = () => {
    if (cartItems.length === 0) return
    
    setPaymentLoading(true)
    
    // Simulate payment processing delay (2 seconds)
    setTimeout(() => {
      setPaymentLoading(false)
      setPaymentSuccess(true)
      clearCart()
    }, 2000)
  }

  const handleContinueShopping = () => {
    setPaymentSuccess(false)
    navigate('/')
  }

  return (
    <>
      <Navbar />
      
      {/* Payment Success Modal */}
      {paymentSuccess && (
        <div className="payment-success-modal-overlay">
          <div className="payment-success-modal">
            <div className="success-icon">✓</div>
            <h2>Payment Successful!</h2>
            <p className="success-message">
              Your order has been placed successfully.
            </p>
            
            <div className="payment-details">
              <div className="detail-row">
                <span>Payment Method:</span>
                <strong>
                  {paymentMethod === 'credit-card' && 'Credit/Debit Card'}
                  {paymentMethod === 'upi' && 'UPI/Wallet'}
                  {paymentMethod === 'paypal' && 'PayPal'}
                  {paymentMethod === 'cod' && 'Cash on Delivery'}
                </strong>
              </div>
              <div className="detail-row">
                <span>Amount Paid:</span>
                <strong>{formatPrice(finalTotal)}</strong>
              </div>
              <div className="detail-row">
                <span>Order ID:</span>
                <strong>ORD-{Date.now()}</strong>
              </div>
            </div>

            <button 
              type="button"
              className="button button-primary"
              onClick={handleContinueShopping}
              style={{ width: '100%', marginTop: '20px' }}
            >
              Continue Shopping
            </button>
          </div>
        </div>
      )}

      {/* Payment Loading Modal */}
      {paymentLoading && (
        <div className="payment-loading-modal-overlay">
          <div className="payment-loading-modal">
            <div className="loader"></div>
            <p>Processing Payment...</p>
          </div>
        </div>
      )}
      
      <main className="cart-page">
        {cartItems.length === 0 ? (
          <section className="empty-cart-section">
            <div className="empty-cart-content">
              <div className="empty-cart-icon">🛒</div>
              <h2>Your Cart is Empty</h2>
              <p>Start shopping to add products to your cart</p>
              <Link to="/" className="button button-primary">
                Continue Shopping
              </Link>
            </div>
          </section>
        ) : (
          <div className="cart-container">
            <section className="cart-items-section">
              <div className="cart-header">
                <h1>Shopping Cart</h1>
                <p className="item-count">{totalItems} item{totalItems !== 1 ? 's' : ''}</p>
              </div>

              <div className="cart-items-list">
                {cartItems.map((item) => {
                  const quantity = quantities[item.id] || 1
                  const subtotal = calculateItemSubtotal(item.price, quantity)
                  const title = item.company || item.brand || item.type || item.product || item.title

                  return (
                    <article key={item.id} className="cart-item-card">
                      <Link to={`/mobiles/${item.id}`} className="cart-item-image-link">
                        <img src={item.image} alt={title} />
                      </Link>

                      <div className="cart-item-details">
                        <Link to={`/mobiles/${item.id}`} className="custom-link">
                          <h3>{title}</h3>
                        </Link>
                        <p className="cart-item-model">{item.model}</p>
                        <div className="cart-item-meta">
                          <span className="stock-status">In Stock</span>
                        </div>
                      </div>

                      <div className="cart-item-actions">
                        <div className="quantity-selector">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, quantity - 1)}
                            aria-label="Decrease quantity"
                          >
                            −
                          </button>
                          <span>{quantity}</span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, quantity + 1)}
                            aria-label="Increase quantity"
                          >
                            +
                          </button>
                        </div>

                        <div className="cart-item-price">
                          <p className="price">{formatPrice(item.price)}</p>
                          <p className="subtotal">
                            Subtotal: <strong>{formatPrice(subtotal)}</strong>
                          </p>
                        </div>

                        <button
                          type="button"
                          className="remove-btn"
                          onClick={() => removeFromCart(item)}
                          aria-label="Remove item"
                        >
                          Remove
                        </button>
                      </div>
                    </article>
                  )
                })}
              </div>
            </section>

            <section className="order-summary-section">
              <div className="order-summary-card">
                <h2>Order Summary</h2>

                <div className="summary-row">
                  <span>Subtotal</span>
                  <span>{formatPrice(calculateCartTotal())}</span>
                </div>

                <div className="summary-row">
                  <span>Delivery Charge</span>
                  <span className={deliveryCharge === 0 ? 'free' : ''}>
                    {deliveryCharge === 0 ? 'FREE' : formatPrice(deliveryCharge)}
                  </span>
                </div>

                <div className="summary-row">
                  <span>Discount (5%)</span>
                  <span className="discount">−{formatPrice(discount)}</span>
                </div>

                <div className="summary-divider"></div>

                <div className="summary-row total">
                  <span>Total Amount</span>
                  <span>{formatPrice(finalTotal)}</span>
                </div>

                <div className="payment-options">
                  <h3 style={{ marginTop: '20px', marginBottom: '10px', fontSize: '1.1rem' }}>Payment Method</h3>
                  <div className="payment-methods-grid" style={{ display: 'grid', gap: '10px', marginBottom: '20px' }}>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                      <input 
                        type="radio" 
                        name="payment" 
                        value="credit-card" 
                        checked={paymentMethod === 'credit-card'}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                      />
                      Credit / Debit Card
                    </label>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                      <input 
                        type="radio" 
                        name="payment" 
                        value="upi" 
                        checked={paymentMethod === 'upi'}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                      />
                      UPI / Wallet
                    </label>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                      <input 
                        type="radio" 
                        name="payment" 
                        value="paypal" 
                        checked={paymentMethod === 'paypal'}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                      />
                      PayPal
                    </label>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                      <input 
                        type="radio" 
                        name="payment" 
                        value="cod" 
                        checked={paymentMethod === 'cod'}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                      />
                      Cash on Delivery
                    </label>
                  </div>
                </div>

                <button 
                  type="button" 
                  className="button button-primary checkout-btn"
                  onClick={handleCheckout}
                >
                  Proceed to Checkout
                </button>

                <Link to="/" className="button button-secondary continue-shopping-btn">
                  Continue Shopping
                </Link>

                <div className="security-badges">
                  <span>🔒 Secure Checkout</span>
                  <span>✓ Easy Returns</span>
                </div>
              </div>
            </section>
          </div>
        )}
      </main>
    </>
  )
}

export default UserCart