import React, { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'

import { useCart } from '../context/CartContext'

const getDisplayName = (item) => item.company || item.brand || item.type || item.title || item.product || item.model

const getFilterValue = (item, filterKey) => item[filterKey] || getDisplayName(item)

const formatPrice = (value) => {
  const price = Number(value)
  if (Number.isNaN(price)) {
    return value
  }

  return `$${price.toFixed(2)}`
}

const CategoryGrid = ({
  title,
  description,
  items,
  routeBase,
  filterKey,
  accent = 'Fresh picks',
}) => {
  const { addToCart } = useCart()
  const [selectedFilters, setSelectedFilters] = useState([])

  const filterValues = useMemo(() => {
    return Array.from(new Set(items.map((item) => getFilterValue(item, filterKey))))
  }, [items, filterKey])

  const visibleItems = selectedFilters.length
    ? items.filter((item) => selectedFilters.includes(getFilterValue(item, filterKey)))
    : items

  const toggleFilter = (value) => {
    setSelectedFilters((current) =>
      current.includes(value) ? current.filter((item) => item !== value) : [...current, value],
    )
  }

  return (
    <section className="catalog-page">
      <div className="catalog-header">
        <div>
          <p className="section-kicker">{accent}</p>
          <h2>{title}</h2>
          <p className="section-copy">{description}</p>
        </div>
        <div className="catalog-summary">
          <span>{visibleItems.length} products</span>
          <span>{filterValues.length} filters</span>
        </div>
      </div>

      <div className="catalog-shell">
        <aside className="catalog-filters">
          <div className="filters-head">
            <h3>Shop by {filterKey}</h3>
            <button type="button" className="text-button" onClick={() => setSelectedFilters([])}>
              Clear
            </button>
          </div>

          <div className="filter-list">
            {filterValues.map((value) => (
              <label key={value} className="filter-chip">
                <input
                  type="checkbox"
                  checked={selectedFilters.includes(value)}
                  onChange={() => toggleFilter(value)}
                />
                <span>{value}</span>
              </label>
            ))}
          </div>
        </aside>

        <div className="catalog-grid">
          {visibleItems.map((item, index) => {
            const label = getDisplayName(item)
            const route = item.id ? `${routeBase}/${item.id}` : routeBase
            const rating = (4.3 + (index % 5) * 0.1).toFixed(1)
            const discount = 12 + (index % 4) * 6
            const price = formatPrice(item.price)
            const originalPrice = Number(item.price)
              ? `$${(Number(item.price) * 1.18).toFixed(2)}`
              : null

            return (
              <article key={`${label}-${item.id || index}`} className="catalog-card">
                <Link to={route} className="catalog-media">
                  <span className="discount-badge">-{discount}%</span>
                  <img src={item.image} alt={label} />
                </Link>

                <div className="catalog-body">
                  <p className="catalog-kicker">{item.category || item.product}</p>
                  <h3>{label}</h3>
                  <p className="catalog-model">{item.model || item.title}</p>

                  <div className="rating-row">
                    <span className="stars">★★★★★</span>
                    <span>{rating}</span>
                  </div>

                  <div className="price-row">
                    <span className="price">{price}</span>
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
  )
}

export default CategoryGrid
