import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

import { useCart } from '../context/CartContext'
import { useScrollReveal } from '../../hooks/useScrollReveal'
import { acData } from '../data/ac'
import { booksData } from '../data/books'
import { computerData } from '../data/computers'
import { fridgeData } from '../data/fridge'
import { furnitureData } from '../data/furniture'
import { kitchenData } from '../data/kitchen'
import { menData } from '../data/men'
import { mobileData } from '../data/mobiles'
import { speakerData } from '../data/speaker'
import { tvData } from '../data/tv'
import { watchData } from '../data/watch'
import { womanData } from '../data/woman'

const heroSlides = [
  {
    image: '/assets/Landing/B1/1.jpg',
    eyebrow: 'Exclusive Deals',
    title: 'Shop the Best Electronics, Fashion & Gadgets at Unbeatable Prices.',
    copy:
      'Discover the latest products with premium deals, fast shipping, and secure checkout. Your trusted online shopping destination.',
  },
  {
    image: '/assets/Landing/B2/2.jpg',
    eyebrow: 'Trending Now',
    title: 'Explore Todays Top Picks in Mobiles, Watches & Fashion.',
    copy:
      'Browse curated collections with real-time inventory and verified customer reviews. Shop with confidence.',
  },
  {
    image: '/assets/Landing/B3/3.jpg',
    eyebrow: 'Limited Time Offers',
    title: 'Up to 50% Off on Electronics, Computers & More.',
    copy:
      'Flash deals every day. Fast delivery. Hassle-free returns. Join millions of satisfied shoppers.',
  },
]

const categoryCards = [
  { title: 'Mobiles', route: '/mobiles', image: mobileData[0].image, note: 'Phones & Accessories' },
  { title: 'Computers', route: '/computers', image: computerData[0].image, note: 'Laptops & Desktops' },
  { title: 'Watches', route: '/watch', image: watchData[0].image, note: 'Smart & Premium' },
  { title: 'Men\'s Fashion', route: '/men', image: menData[0].image, note: 'Clothing & Accessories' },
  { title: 'Women\'s Fashion', route: '/woman', image: womanData[0].image, note: 'Apparel & Styles' },
  { title: 'Furniture', route: '/furniture', image: furnitureData[0].image, note: 'Home & Living' },
  { title: 'Kitchen', route: '/kitchen', image: kitchenData[0].image, note: 'Appliances' },
  { title: 'Cooling Systems', route: '/ac', image: acData[0].image, note: 'AC & Fans' },
]

const featuredCollections = [
  {
    title: 'Trending Mobiles',
    description: 'Latest smartphones from top brands at unbeatable prices.',
    routeBase: '/mobiles',
    items: mobileData.slice(0, 4),
  },
  {
    title: 'Best Sellers',
    description: 'Most popular products trusted by millions of customers.',
    routeBase: '/furniture',
    items: furnitureData.slice(0, 4),
  },
  {
    title: 'Top Watches',
    description: 'Premium smartwatches and analog watches from leading brands.',
    routeBase: '/watch',
    items: watchData.slice(0, 4),
  },
]

const reviewCards = [
  {
    quote:
      'Great selection and competitive prices! Delivery was fast and the product quality exceeded my expectations.',
    name: 'Rajesh Kumar',
    role: 'Verified Buyer',
  },
  {
    quote:
      'The website is easy to navigate and the checkout process is smooth. Highly recommend Shoppy for online shopping!',
    name: 'Priya Sharma',
    role: 'Verified Buyer',
  },
  {
    quote:
      'Excellent customer service and reliable shipping. I found everything I needed at great prices. 5 stars!',
    name: 'Amit Patel',
    role: 'Verified Buyer',
  },
]

const stats = [
  { value: '2M+', label: 'active shoppers' },
  { value: '10K+', label: 'products' },
  { value: '4.8/5', label: 'customer rating' },
]

const formatPrice = (value) => {
  const price = Number(value)
  return Number.isNaN(price) ? value : `$${price.toFixed(2)}`
}

const renderStars = (rating) => {
  const filled = Math.round(rating)
  return '★★★★★'.slice(0, filled).padEnd(5, '☆')
}

const Products = () => {
  const [activeSlide, setActiveSlide] = useState(0)
  const { addToCart } = useCart()
  const [searchQuery, setSearchQuery] = useState('')
  const [filteredProducts, setFilteredProducts] = useState([])

  // Initialize scroll reveal
  useEffect(() => {
    const revealElements = document.querySelectorAll('.reveal, .reveal-stagger-item')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px',
      }
    )

    revealElements.forEach((el) => observer.observe(el))

    return () => {
      revealElements.forEach((el) => observer.unobserve(el))
    }
  }, [])

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroSlides.length)
    }, 4500)

    return () => window.clearInterval(interval)
  }, [])

  // Handle search functionality
  useEffect(() => {
    const query = localStorage.getItem('searchQuery')
    if (query) {
      setSearchQuery(query)
      localStorage.removeItem('searchQuery')

      // Combine all products
      const allProducts = [
        ...mobileData,
        ...computerData,
        ...watchData,
        ...menData,
        ...womanData,
        ...furnitureData,
        ...kitchenData,
        ...acData,
        ...booksData,
        ...fridgeData,
        ...speakerData,
        ...tvData,
      ]

      // Filter products based on search query
      const filtered = allProducts.filter(
        (product) =>
          (product.brand && product.brand.toLowerCase().includes(query.toLowerCase())) ||
          (product.company && product.company.toLowerCase().includes(query.toLowerCase())) ||
          (product.title && product.title.toLowerCase().includes(query.toLowerCase())) ||
          (product.type && product.type.toLowerCase().includes(query.toLowerCase())) ||
          (product.product && product.product.toLowerCase().includes(query.toLowerCase())) ||
          (product.model && product.model.toLowerCase().includes(query.toLowerCase()))
      )
      setFilteredProducts(filtered)
    }
  }, [])

  return (
    <main className="storefront">
      {/* Search Results Section */}
      {searchQuery && filteredProducts.length > 0 && (
        <section className="search-results-section reveal">
          <div className="section-block">
            <div className="section-heading">
              <div>
                <p className="section-kicker">Search Results</p>
                <h2>Results for "{searchQuery}"</h2>
              </div>
              <p className="section-copy">
                Found {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''}
              </p>
            </div>

            <div className="product-grid">
              {filteredProducts.slice(0, 12).map((item, index) => {
                const title = item.company || item.brand || item.type || item.product || item.title
                const route = item.id ? `/mobiles/${item.id}` : '/mobiles'
                const rating = 4.3 + (index % 4) * 0.1
                const discount = 14 + index * 3
                const originalPrice = Number(item.price)
                  ? `₹${(Number(item.price) * 1.18).toFixed(0)}`
                  : null

                return (
                  <article key={`${title}-${item.id || index}`} className="product-card reveal-stagger-item">
                    <Link to={route} className="product-image-link">
                      <span className="discount-badge">-{discount}%</span>
                      <img src={item.image} alt={title} />
                    </Link>
                    <div className="product-card-body">
                      <p className="catalog-kicker">{item.category || item.product}</p>
                      <h3>{title}</h3>
                      <p className="catalog-model">{item.model || item.title}</p>
                      <div className="rating-row">
                        <span className="stars">{renderStars(rating)}</span>
                        <span>{rating.toFixed(1)}</span>
                      </div>
                      <div className="price-row">
                        <span className="price">₹{item.price}</span>
                        {originalPrice ? <span className="old-price">{originalPrice}</span> : null}
                      </div>
                      <div className="card-actions">
                        <Link to={route} className="button button-secondary">
                          Quick View
                        </Link>
                        <button type="button" className="button button-primary" onClick={() => addToCart(item)}>
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        </section>
      )}

      {searchQuery && filteredProducts.length === 0 && (
        <section className="search-no-results">
          <div className="section-block" style={{ textAlign: 'center', padding: '4rem 2rem' }}>
            <p style={{ fontSize: '3rem', marginBottom: '1rem' }}>🔍</p>
            <h2>No products found for "{searchQuery}"</h2>
            <p style={{ color: 'var(--muted)', marginBottom: '2rem' }}>
              Try a different search or browse our categories
            </p>
            <Link to="/" className="button button-primary">
              Back to Shopping
            </Link>
          </div>
        </section>
      )}

      {!searchQuery && (
        <>
          <section className="hero-section">
            <div className="hero-copy">
              <p className="section-kicker">Welcome to Shoppy</p>
              <h1>Shop Everything Online with Trusted Brands & Best Prices.</h1>
              <p className="hero-text">
                Discover electronics, fashion, gadgets, and home essentials all in one place. Enjoy exclusive deals, fast shipping, and secure payments.
              </p>

              <div className="hero-actions">
                <a href="#featured" className="button button-primary">
                  Start Shopping
                </a>
                <a href="#categories" className="button button-secondary">
              Browse Categories
            </a>
          </div>

          <div className="hero-pills">
            <span>Free Shipping</span>
            <span>24/7 Support</span>
            <span>Secure Payment</span>
          </div>

          <div className="hero-stats">
            {stats.map((stat) => (
              <div key={stat.label} className="stat-card">
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-visual">
          {heroSlides.map((slide, index) => (
            <article key={slide.title} className={`hero-slide ${index === activeSlide ? 'is-active' : ''}`}>
              <img src={slide.image} alt={slide.title} />
              <div className="hero-slide-overlay">
                <span>{slide.eyebrow}</span>
                <h2>{slide.title}</h2>
                <p>{slide.copy}</p>
              </div>
            </article>
          ))}

          <div className="hero-mini-grid">
            <div className="mini-panel">
              <span>Today&apos;s offer</span>
              <strong>Up to 40% off</strong>
            </div>
            <div className="mini-panel mini-panel--light">
              <span>Express delivery</span>
              <strong>2 hour dispatch</strong>
            </div>
          </div>
        </div>
      </section>

      <section id="categories" className="section-block reveal">
        <div className="section-heading">
          <div>
            <p className="section-kicker">Shop by category</p>
            <h2>Browse Our Popular Categories</h2>
          </div>
          <p className="section-copy">
            Find exactly what you're looking for with easy-to-browse categories and latest collections.
          </p>
        </div>

        <div className="category-grid">
          {categoryCards.map((category, index) => (
            <Link key={category.title} to={category.route} className="category-card custom-link reveal-stagger-item">
              <div className="category-image-wrap">
                <img src={category.image} alt={category.title} />
              </div>
              <div className="category-card-copy">
                <h3>{category.title}</h3>
                <p>{category.note}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section id="featured" className="section-block reveal">
        <div className="section-heading">
          <div>
            <p className="section-kicker">Featured products</p>
            <h2>Handpicked Deals for You</h2>
          </div>
        </div>

        {featuredCollections.map((collection) => (
          <div key={collection.title} className="collection-block">
            <div className="collection-header">
              <div>
                <h3>{collection.title}</h3>
                <p>{collection.description}</p>
              </div>
              <Link to={collection.routeBase} className="text-button">
                View all
              </Link>
            </div>

            <div className="product-grid">
              {collection.items.map((item, index) => {
                const title = item.company || item.brand || item.type || item.product || item.title
                const route = item.id ? `${collection.routeBase}/${item.id}` : collection.routeBase
                const rating = 4.3 + (index % 4) * 0.1
                const discount = 14 + index * 3
                const originalPrice = Number(item.price)
                  ? `$${(Number(item.price) * 1.18).toFixed(2)}`
                  : null

                return (
                  <article key={`${title}-${item.id || index}`} className="product-card reveal-stagger-item">
                    <Link to={route} className="product-image-link">
                      <span className="discount-badge">-{discount}%</span>
                      <img src={item.image} alt={title} />
                    </Link>
                    <div className="product-card-body">
                      <p className="catalog-kicker">{item.category || item.product}</p>
                      <h3>{title}</h3>
                      <p className="catalog-model">{item.model || item.title}</p>
                      <div className="rating-row">
                        <span className="stars">{renderStars(rating)}</span>
                        <span>{rating.toFixed(1)}</span>
                      </div>
                      <div className="price-row">
                        <span className="price">{formatPrice(item.price)}</span>
                        {originalPrice ? <span className="old-price">{originalPrice}</span> : null}
                      </div>
                      <div className="card-actions">
                        <Link to={route} className="button button-secondary">
                          Quick View
                        </Link>
                        <button type="button" className="button button-primary" onClick={() => addToCart(item)}>
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        ))}
      </section>

      <section className="offer-band reveal">
        <div>
          <p className="section-kicker">Deals & Offers</p>
          <h2>Don't Miss Out on Exclusive Discounts and Limited-Time Offers.</h2>
        </div>
        <Link to="/mobiles" className="button button-primary">
          Shop Deals
        </Link>
      </section>

      <section className="section-block reveal">
        <div className="section-heading">
          <div>
            <p className="section-kicker">Customer reviews</p>
            <h2>What Our Customers Say</h2>
          </div>
        </div>

        <div className="review-grid">
          {reviewCards.map((review) => (
            <article key={review.name} className="review-card reveal-stagger-item">
              <p className="review-quote">&ldquo;{review.quote}&rdquo;</p>
              <div className="review-meta">
                <strong>{review.name}</strong>
                <span>{review.role}</span>
              </div>
            </article>
          ))}
        </div>
      </section>
        </>
      )}

      {/* Newsletter Section - Always Shown */}
      <section className="newsletter-section">
        <div>
          <p className="section-kicker">Newsletter</p>
          <h2>Subscribe for Exclusive Deals and Updates</h2>
        </div>
        <form className="newsletter-form" onSubmit={(event) => event.preventDefault()}>
          <input type="email" placeholder="Enter your email address" aria-label="Email address" />
          <button type="submit" className="button button-primary">
            Subscribe
          </button>
        </form>
      </section>

      {/* Footer - Always Shown */}
      <footer className="site-footer">
        <div className="footer-brand">
          <div className="footer-logo">Shoppy</div>
          <p>
            Your trusted online destination for electronics, fashion, gadgets, and everything in between.
          </p>
        </div>

        <div>
          <h3>About Us</h3>
          <a href="#featured">About Shoppy</a>
          <a href="#categories">Careers</a>
          <a href="#featured">Press</a>
        </div>

        <div>
          <h3>Customer Support</h3>
          <a href="/cart">Track Order</a>
          <a href="/mobiles">Shipping Info</a>
          <a href="/kitchen">Returns</a>
        </div>

        <div>
          <h3>Connect With Us</h3>
          <div className="social-row">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">f</a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">📷</a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="YouTube">▶</a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter">𝕏</a>
          </div>
        </div>
      </footer>

      <div className="footer-copy">© 2026 Shoppy. All rights reserved. Built by Amanisai Pokala</div>
    </main>
  )
}

export default Products
