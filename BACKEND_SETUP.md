# E-Mart Ecommerce Platform - Complete Setup Guide

## 🏗️ Project Structure

```
shoppy/
├── src/                    # React Frontend
│   ├── App.jsx
│   ├── App.css
│   └── stores/
│       ├── components/
│       ├── pages/
│       ├── singles/
│       ├── data/
│       └── context/
├── public/                 # Static assets
├── server/                 # Node.js Backend
│   ├── server.js          # Express server
│   ├── db.js              # Database connection
│   ├── routes.js          # API routes
│   ├── controllers.js     # Route handlers
│   ├── package.json       # Backend dependencies
│   ├── .env               # Database credentials (don't commit!)
│   ├── .env.example       # Template for .env
│   ├── schema.sql         # Database schema
│   └── SETUP.md           # Backend setup instructions
├── package.json           # Frontend dependencies
├── vite.config.js
└── README.md              # This file
```

## 🚀 Quick Start

### Prerequisites
- **Node.js** v16+ (https://nodejs.org/)
- **PostgreSQL** (https://www.postgresql.org/)
- **npm** or **yarn** package manager

### Option 1: Quick Setup (Automated)

**For Windows (PowerShell):**
```powershell
# Install frontend dependencies
npm install

# Install backend dependencies
cd server
npm install
cd ..

# Start both frontend and backend
# Terminal 1:
npm run dev

# Terminal 2:
cd server && npm start
```

**For Mac/Linux (Bash):**
```bash
# Install frontend dependencies
npm install

# Install backend dependencies
cd server
npm install
cd ..

# Terminal 1:
npm run dev

# Terminal 2:
cd server && npm start
```

### Option 2: Manual Setup (Step by Step)

#### Step 1: Install Frontend Dependencies
```bash
npm install
```

#### Step 2: Set Up PostgreSQL Database

**Windows:**
1. Open PostgreSQL (pgAdmin or SQL Shell)
2. Create database:
```sql
CREATE DATABASE emart OWNER postgres;
```

**Mac/Linux Terminal:**
```bash
createdb -U postgres emart
```

#### Step 3: Initialize Database Schema

```bash
# Navigate to server folder
cd server

# Create tables and load sample data
psql -U postgres -d emart -f schema.sql
```

#### Step 4: Configure Backend Environment

The `.env` file is already set up with:
```
DB_HOST=localhost
DB_PORT=5432
DB_NAME=emart
DB_USER=postgres
DB_PASSWORD=amani123
PORT=5000
NODE_ENV=development
```

#### Step 5: Install Backend Dependencies

```bash
npm install
```

#### Step 6: Run Frontend & Backend

**Terminal 1 - Frontend (Vite dev server):**
```bash
# From root directory
npm run dev
```
Output: `http://localhost:5174`

**Terminal 2 - Backend (Express API):**
```bash
# From server directory
npm start
```
Output:
```
╔════════════════════════════════════════╗
║  E-Mart Backend Server                 ║
║  Server running on port 5000           ║
║  Environment: development              ║
╚════════════════════════════════════════╝
```

## 🌐 API Endpoints

### Health & Database
- `GET http://localhost:5000/health` - Server status
- `GET http://localhost:5000/api/db-test` - Database connection test

### Products
- `GET http://localhost:5000/api/products` - List all products
- `GET http://localhost:5000/api/products?limit=20&offset=0` - Paginate products
- `GET http://localhost:5000/api/products/:id` - Get product by ID
- `GET http://localhost:5000/api/products/search?q=iphone` - Search products
- `GET http://localhost:5000/api/category/:category` - Get products by category
- `GET http://localhost:5000/api/categories` - Get all categories

### Example API Calls

**Fetch all products:**
```bash
curl http://localhost:5000/api/products
```

**Search products:**
```bash
curl "http://localhost:5000/api/products/search?q=iphone"
```

**Get products by category:**
```bash
curl http://localhost:5000/api/category/mobiles
```

## 🔌 Connect Frontend to Backend

Update your React components to use the API:

```javascript
// Example: Fetch products from backend
const fetchProducts = async () => {
  try {
    const response = await fetch('http://localhost:5000/api/products');
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching products:', error);
  }
};

// Example: Search products
const searchProducts = async (query) => {
  try {
    const response = await fetch(
      `http://localhost:5000/api/products/search?q=${query}`
    );
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error searching:', error);
  }
};

// Example: Get category
const getCategory = async (category) => {
  try {
    const response = await fetch(
      `http://localhost:5000/api/category/${category}`
    );
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching category:', error);
  }
};
```

## 📊 Database Schema

### Products Table
```sql
id              INT PRIMARY KEY AUTO_INCREMENT
product         VARCHAR(255) - Product name
category        VARCHAR(100) - Category name
company         VARCHAR(100) - Company/Manufacturer
brand           VARCHAR(100) - Brand name
model           VARCHAR(100) - Model name
image           VARCHAR(255) - Image URL
price           DECIMAL(10,2) - Product price
description     TEXT - Product description
created_at      TIMESTAMP - Creation time
updated_at      TIMESTAMP - Last update time
```

## 🔒 Security & Environment Variables

**⚠️ IMPORTANT:**
- **NEVER** commit `.env` file to Git
- Use `.env.example` as template
- Change password in `.env` for production
- Keep PostgreSQL credentials secure

### For Production:
1. Change database password in `.env`
2. Use environment-specific credentials
3. Set `NODE_ENV=production`
4. Use HTTPS for API calls
5. Enable CORS properly

## 🔧 Troubleshooting

### "Connection refused" Error
```
✗ Failed to connect to PostgreSQL
```
**Solutions:**
- Ensure PostgreSQL is running
- Check DB_HOST, DB_PORT, DB_USER, DB_PASSWORD in `.env`
- Verify database exists: `createdb -U postgres emart`

### "Port 5000 already in use"
```
listen EADDRINUSE: address already in use :::5000
```
**Solutions:**
- Change PORT in `server/.env` to 5001, 5002, etc.
- Or kill the process using port 5000

### "Module not found" Error
```
Cannot find module 'express'
```
**Solutions:**
- Run `npm install` in server folder
- Ensure you're in the correct directory

### Frontend not connecting to backend
**Solutions:**
- Verify backend is running on port 5000
- Check CORS is enabled in Express
- Use `http://localhost:5000` not `localhost:5000`
- Check browser console for errors

## 📦 Project Scripts

### Frontend Scripts
```json
{
  "dev": "vite",           // Start dev server on port 5174
  "build": "vite build",   // Build for production
  "preview": "vite preview" // Preview production build
}
```

### Backend Scripts
```json
{
  "start": "node server.js",           // Run production
  "dev": "node --watch server.js"      // Run with auto-reload
}
```

## 🎯 Development Workflow

1. **Start Frontend** (Terminal 1):
   ```bash
   npm run dev
   ```
   Access at `http://localhost:5174`

2. **Start Backend** (Terminal 2):
   ```bash
   cd server
   npm start
   ```
   API running at `http://localhost:5000`

3. **Edit Code**:
   - Frontend: Changes auto-reload in browser
   - Backend: Manual reload with `npm run dev` for auto-reload

4. **Test API**:
   - Use `http://localhost:5000/api/db-test` to verify connection

## 📱 Responsive Design

The frontend is fully responsive for:
- **Desktop** (1920px+)
- **Tablet** (768px - 1024px)
- **Mobile** (320px - 767px)

## 🎨 Features

✅ Professional ecommerce UI
✅ Product catalog with filtering
✅ Shopping cart functionality
✅ Search products
✅ Category navigation
✅ Responsive design
✅ RESTful API backend
✅ PostgreSQL database
✅ Secure credential management

## 📝 Next Steps

1. ✅ Set up PostgreSQL and backend server
2. ✅ Test API endpoints
3. Load your product data into database
4. Connect React components to API
5. Implement authentication (optional)
6. Deploy to production

## 🆘 Support

For issues:
1. Check `server/SETUP.md` for backend setup details
2. Review PostgreSQL logs
3. Check Node.js console for error messages
4. Verify all environment variables in `.env`
5. Ensure ports 5000 (backend) and 5174 (frontend) are available

## 📄 License

E-Mart © 2026. All rights reserved.

---

**Happy coding! 🚀**
