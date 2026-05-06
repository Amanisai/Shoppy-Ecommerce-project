# 🛍️ Shoppy - Modern E-Commerce Platform

A full-featured e-commerce shopping application built with React, Vite, and Node.js. Shoppy provides a seamless shopping experience with multiple product categories, intelligent search, shopping cart management, and a smooth checkout process.

---

## ✨ Features

- **🏪 Multiple Product Categories** - Browse 12+ categories including Mobiles, Computers, Books, Furniture, Kitchen, AC, Watches, Men's Wear, Women's Wear, Speakers, TV, and Fridges
- **🔍 Smart Search** - Real-time search across all products with category filtering
- **🛒 Shopping Cart** - Full-featured cart with quantity management, price calculation, and local storage persistence
- **💳 Payment System** - Dummy payment gateway with multiple payment methods (Credit Card, UPI, PayPal, COD)
- **📱 Responsive Design** - Mobile-first design that works seamlessly on all devices
- **✨ Scroll Animations** - Smooth fade-in and slide-up animations as you scroll through products
- **🎨 Modern UI** - Professional design with gradient effects, smooth transitions, and intuitive navigation
- **💾 Persistent Cart** - Shopping cart data saved to browser's localStorage
- **⭐ Product Ratings** - Display product ratings and reviews for informed purchasing
- **🏷️ Discount Badges** - Show discounts and special offers on products
- **🔐 User Authentication** - Sign in functionality (UI-ready for backend integration)

---

## 🛠️ Tech Stack

### Frontend
- **React 18+** - UI library with hooks (useState, useEffect, useContext)
- **Vite** - Lightning-fast build tool and dev server
- **React Router DOM** - Client-side routing and navigation
- **CSS3** - Custom styling with CSS variables and animations
- **Context API** - State management for cart functionality
- **Intersection Observer API** - Native scroll reveal animations

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework (setup ready in `/server`)
- **SQL Database** - Schema and controllers prepared

### Browser APIs
- **localStorage** - Client-side data persistence
- **IntersectionObserver** - Efficient scroll animations

---

## 📁 Project Structure

```
shoppy/
├── src/
│   ├── stores/
│   │   ├── components/          # React components
│   │   │   ├── Navbar.jsx       # Navigation bar with search
│   │   │   ├── Products.jsx     # Main landing & search results
│   │   │   ├── CartSummary.jsx  # Shipping banner
│   │   │   ├── AC.jsx           # Category pages
│   │   │   ├── Mobiles.jsx
│   │   │   ├── Watch.jsx
│   │   │   ├── Woman.jsx
│   │   │   └── [other category components]
│   │   ├── singles/             # Individual product pages
│   │   │   ├── MobileSingle.jsx
│   │   │   ├── AcSingle.jsx
│   │   │   └── [other single product pages]
│   │   ├── pages/               # Page components
│   │   │   ├── LandingPage.jsx
│   │   │   ├── Login.jsx
│   │   │   └── [other pages]
│   │   ├── data/                # Product data
│   │   │   ├── mobiles.js
│   │   │   ├── computers.js
│   │   │   ├── ac.js
│   │   │   └── [other data files]
│   │   ├── context/             # React Context
│   │   │   └── CartContext.jsx  # Cart state management
│   │   └── UserCart.jsx         # Shopping cart page
│   ├── hooks/
│   │   └── useScrollReveal.js   # Custom hook for animations
│   ├── App.jsx                  # Main app component
│   ├── App.css                  # Global styles & animations
│   ├── main.jsx                 # Entry point
│   └── [other style files]
├── server/                       # Backend setup
│   ├── server.js                # Express server
│   ├── controllers.js           # Route controllers
│   ├── routes.js                # API routes
│   ├── db.js                    # Database connection
│   └── schema.sql               # Database schema
├── public/                       # Static assets
│   └── assets/                  # Product images & data
│       ├── Mobiles/
│       ├── Computers/
│       ├── AC/
│       ├── Landing/             # Hero banner images
│       └── [other categories]
├── package.json                 # Frontend dependencies
├── vite.config.js              # Vite configuration
└── index.html                  # HTML entry point
```

---

## 🚀 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager

### Frontend Setup

```bash
# Clone the repository
git clone <repository-url>
cd shoppy

# Install frontend dependencies
npm install

# Start the development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The application will run at `http://localhost:5173`

### Backend Setup (Optional)

```bash
# Navigate to server directory
cd server

# Install backend dependencies
npm install

# Start the backend server
node server.js

# Backend will run at http://localhost:5000
```

---

## 📖 Usage

### Browsing Products
1. Navigate to the home page to see featured products
2. Browse categories from the "Browse Our Popular Categories" section
3. Click any product to view detailed information

### Searching for Products
1. Use the search bar in the navigation header
2. Type your search query (brand, product name, model, etc.)
3. Results will filter across all 12+ product categories

### Shopping Cart
1. Click "Add to Cart" on any product
2. View cart by clicking the cart icon in the navbar showing item count and total price
3. Adjust quantities or remove items
4. Proceed to checkout

### Checkout & Payment
1. Click "Proceed to Checkout" in cart
2. Select a payment method:
   - **Credit Card** - Dummy validation
   - **UPI** - Dummy validation
   - **PayPal** - Dummy validation
   - **Cash on Delivery** - No validation required
3. Click "Pay Now" to process (simulated 2-second loading)
4. View success message with order details
5. Click "Continue Shopping" to return home

### User Authentication
1. Click sign-in icon in navbar
2. Navigate to login page
3. Enter credentials (UI ready for backend integration)

---

## 🎨 Features Explained

### Search Functionality
- Searches across product fields: brand, company, title, type, product, model
- Case-insensitive matching
- Displays up to 12 results
- Shows "No results found" message when applicable

### Shopping Cart
- Stores items with quantity management
- Real-time total price calculation with ₹ currency format
- Persists to localStorage for session continuity
- Displays item count in navbar

### Payment System
- **Dummy Payment**: Simulates payment processing without real transactions
- **Loading Animation**: 2-second loading state
- **Success Modal**: Professional success display with order summary
- **Payment Methods**: Multiple options for better UX

### Scroll Animations
- Elements fade and slide up as they enter viewport
- Staggered animations for sequential reveals
- Uses native Intersection Observer API (no external dependencies)
- Performance optimized with automatic unobserving

### Responsive Design
- Mobile-first approach
- Breakpoints: 480px, 768px, 1024px
- Touch-friendly navigation and buttons
- Optimized image sizes

---

## 🔧 Configuration

### CSS Variables (Customizable)
Located in `src/App.css`:
```css
:root {
  --primary: #ff9900;           /* Orange primary color */
  --text: #1a1a1a;             /* Dark text */
  --muted: #6a6a6a;            /* Gray text */
  --border: #e0e0e0;           /* Light borders */
  --shadow: rgba(0,0,0,0.1);   /* Shadows */
}
```

### Vite Configuration
Configured in `vite.config.js` with React plugin for HMR (Hot Module Replacement).

---

## 📚 API Integration Ready

### Backend Endpoints Structure (Ready for Implementation)
- `POST /auth/login` - User authentication
- `GET /products` - Fetch all products
- `POST /cart/add` - Add item to cart (backend)
- `POST /orders/create` - Create order
- `POST /payments/process` - Process payment

See `/server` directory for detailed setup.

---

## 🚀 Performance Optimizations

- **Lazy Loading**: Images load as needed
- **Code Splitting**: Route-based code splitting with React Router
- **CSS Variables**: Efficient theming without runtime calculations
- **Intersection Observer**: Native scroll animations without performance overhead
- **Local Storage**: Fast client-side data persistence
- **Vite Dev Server**: Instant HMR for rapid development

---

## 🔮 Future Enhancements

- [ ] Real payment gateway integration (Razorpay, Stripe)
- [ ] Backend database connectivity
- [ ] User authentication with JWT tokens
- [ ] Order history and tracking
- [ ] Product reviews and ratings system
- [ ] Wishlist functionality
- [ ] Email notifications
- [ ] Admin dashboard
- [ ] Analytics and reporting
- [ ] Mobile app version

---

## 📱 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

---

## 📝 Notes for Developers

- **Product Data**: Located in `/src/stores/data/` - easy to connect to real API
- **Styling**: Modular CSS files for each component - easy to maintain
- **State Management**: Context API used - can be upgraded to Redux if needed
- **Images**: All product images in `/public/assets/` - replace with real images
- **Currency**: All prices use Indian Rupee (₹) - easily customizable

---

## 🙏 Contributing

Feel free to fork this project and submit pull requests for any improvements!

---

## 📄 License

This project is open source and available under the MIT License.

---

## 👨‍💻 Built by

Amanisai Pokala

---

© 2026 Shoppy. All rights reserved.

**Version**: 1.0.0  
**Last Updated**: May 2026
