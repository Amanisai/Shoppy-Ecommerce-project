import React from 'react'

const CartSummary = () => {
  return (
    <>
      {/* Shipping Banner at Top */}
      <div className="shipping-banner">
        <span className="shipping-text">📦 Free shipping on all orders ₹1000 & above!</span>
        <span className="banner-divider">|</span>
        <span className="festive-text">Limited time festive deal 🎉</span>
      </div>
    </>
  )
}

export default CartSummary
