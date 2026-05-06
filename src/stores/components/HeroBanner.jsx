import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, Autoplay } from 'swiper/modules'

import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

const HeroBanner = () => {
  const navigate = useNavigate()
  const [activeIndex, setActiveIndex] = useState(0)

  const bannerSlides = [
    {
      id: 1,
      title: 'Premium Smartphones',
      subtitle: 'Latest Technology at Best Prices',
      image: '/assets/Landing/B1/1.jpg',
      badge: 'New Arrivals',
      discount: 'Up to 40% OFF',
      cta1: 'Shop Now',
      cta1Link: '/mobiles',
      cta2: 'Explore Deals',
      cta2Link: '/mobiles',
    },

    {
      id: 2,
      title: 'Ultra-Thin Laptops',
      subtitle: 'Performance Meets Portability',
      image: '/assets/Landing/B2/2.jpg',
      badge: 'Trending',
      discount: 'Up to 35% OFF',
      cta1: 'Shop Now',
      cta1Link: '/computers',
      cta2: 'View Collection',
      cta2Link: '/computers',
    },

    {
      id: 3,
      title: 'Smart Watches',
      subtitle: 'Stay Connected Always',
      image: '/assets/Landing/B3/3.jpg',
      badge: 'Best Seller',
      discount: 'From ₹9,999',
      cta1: 'Discover Now',
      cta1Link: '/watch',
      cta2: 'View All',
      cta2Link: '/watch',
    },

    {
      id: 4,
      title: 'Fashion Forward',
      subtitle: 'Trendy Collection for Every Style',
      image: '/assets/Landing/B4/1.jpg',
      badge: 'Summer Sale',
      discount: 'Up to 50% OFF',
      cta1: 'Browse Now',
      cta1Link: '/woman',
      cta2: 'See More',
      cta2Link: '/woman',
    },

    {
      id: 5,
      title: 'Home Appliances',
      subtitle: 'Smart Living Solutions',
      image: '/assets/Landing/B5/1.jpg',
      badge: 'Limited Time',
      discount: 'Special Offers',
      cta1: 'Shop Now',
      cta1Link: '/kitchen',
      cta2: 'Compare',
      cta2Link: '/kitchen',
    },
  ]

  return (
    <section className="hero-banner-section">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        navigation
        pagination={{ clickable: true }}
        autoplay={{
          delay: 4000,
          disableOnInteraction: false,
        }}
        loop={true}
        speed={1000}
        onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
        className="hero-swiper"
      >
        {bannerSlides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className="hero-slide">
              <img 
                src={slide.image} 
                alt={slide.title} 
                className="hero-slide-bg" 
              />
              <div className="hero-content">
                <span className="hero-badge">
                  {slide.badge}
                </span>

                <h1 className="hero-title">
                  {slide.title}
                </h1>

                <p className="hero-subtitle">
                  {slide.subtitle}
                </p>

                <div className="hero-discount">
                  {slide.discount}
                </div>

                <div className="hero-buttons">
                  <button
                    className="hero-btn-primary"
                    onClick={() => navigate(slide.cta1Link)}
                  >
                    {slide.cta1}
                  </button>

                  <button
                    className="hero-btn-secondary"
                    onClick={() => navigate(slide.cta2Link)}
                  >
                    {slide.cta2}
                  </button>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="hero-counter">
        0{activeIndex + 1} / 0{bannerSlides.length}
      </div>

      <style>{`
        .hero-banner-section {
          width: 100%;
          padding: 20px;
          position: relative;
          background: #f5f5f5;
        }

        .hero-swiper {
          border-radius: 30px;
          overflow: hidden;
        }

        .hero-slide {
          width: 100%;
          height: 80vh;
          display: flex;
          align-items: center;
          padding: 80px;
          position: relative;
          border-radius: 30px;
          overflow: hidden;
          background-color: #1a1a1a;
        }

        .hero-slide-bg {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          z-index: 1;
          opacity: 0.6;
        }

        .hero-content {
          max-width: 600px;
          color: white;
          position: relative;
          z-index: 2;
        }

        .hero-badge {
          display: inline-block;
          background: #ff9800;
          color: white;
          padding: 10px 20px;
          border-radius: 30px;
          font-size: 14px;
          font-weight: 600;
          margin-bottom: 25px;
        }

        .hero-title {
          font-size: 70px;
          font-weight: 800;
          line-height: 1.1;
          margin-bottom: 20px;
        }

        .hero-subtitle {
          font-size: 22px;
          line-height: 1.6;
          margin-bottom: 25px;
          color: rgba(255,255,255,0.9);
        }

        .hero-discount {
          display: inline-block;
          background: rgba(255,255,255,0.15);
          backdrop-filter: blur(10px);
          padding: 14px 24px;
          border-radius: 20px;
          margin-bottom: 35px;
          font-weight: 700;
          font-size: 18px;
        }

        .hero-buttons {
          display: flex;
          gap: 20px;
        }

        .hero-btn-primary {
          background: #ff9800;
          color: white;
          border: none;
          padding: 16px 32px;
          border-radius: 40px;
          font-size: 16px;
          font-weight: 700;
          cursor: pointer;
          transition: 0.3s;
        }

        .hero-btn-primary:hover {
          transform: translateY(-3px);
          background: #ff8800;
        }

        .hero-btn-secondary {
          background: rgba(255,255,255,0.15);
          border: 1px solid rgba(255,255,255,0.4);
          color: white;
          padding: 16px 32px;
          border-radius: 40px;
          font-size: 16px;
          font-weight: 700;
          cursor: pointer;
          backdrop-filter: blur(10px);
          transition: 0.3s;
        }

        .hero-btn-secondary:hover {
          transform: translateY(-3px);
          background: rgba(255,255,255,0.25);
        }

        .hero-counter {
          position: absolute;
          bottom: 40px;
          right: 50px;
          z-index: 10;
          background: rgba(0,0,0,0.4);
          color: white;
          padding: 12px 20px;
          border-radius: 30px;
          backdrop-filter: blur(10px);
          font-weight: 600;
        }

        .swiper-button-next,
        .swiper-button-prev {
          color: white !important;
          background: rgba(255,255,255,0.15);
          width: 55px !important;
          height: 55px !important;
          border-radius: 50%;
          backdrop-filter: blur(10px);
        }

        .swiper-button-next::after,
        .swiper-button-prev::after {
          font-size: 20px !important;
          font-weight: bold;
        }

        .swiper-pagination-bullet {
          background: white !important;
          opacity: 0.6;
        }

        .swiper-pagination-bullet-active {
          opacity: 1;
          width: 30px;
          border-radius: 20px;
        }

        @media screen and (max-width: 768px) {
          .hero-slide {
            height: 70vh;
            padding: 40px;
          }

          .hero-title {
            font-size: 40px;
          }

          .hero-subtitle {
            font-size: 16px;
          }

          .hero-buttons {
            flex-direction: column;
          }

          .hero-btn-primary,
          .hero-btn-secondary {
            width: 100%;
          }
        }
      `}</style>
    </section>
  )
}

export default HeroBanner