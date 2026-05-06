# E-Mart Backend Setup Guide

## Prerequisites

1. **PostgreSQL installed** on your system
   - Download: https://www.postgresql.org/download/
   - Default username: `postgres`
   - Password: `amani123` (as configured in `.env`)

2. **Node.js installed** (v16 or higher)
   - Download: https://nodejs.org/

## Setup Instructions

### Step 1: Install Dependencies

```bash
cd server
npm install
```

### Step 2: Create PostgreSQL Database

Open PostgreSQL command line (pgAdmin or psql) and run:

```sql
CREATE DATABASE emart OWNER postgres;
```

Or using psql terminal:
```bash
createdb -U postgres emart
```

### Step 3: Initialize Database Schema

Connect to the database and run the schema file:

```bash
psql -U postgres -d emart -f schema.sql
```

Or paste the contents of `schema.sql` into PostgreSQL client.

### Step 4: Verify Configuration

Check that `.env` file has correct credentials:

```
DB_HOST=localhost
DB_PORT=5432
DB_NAME=emart
DB_USER=postgres
DB_PASSWORD=amani123
PORT=5000
```

### Step 5: Start Backend Server

```bash
npm start
```

Or for development with auto-reload:

```bash
npm run dev
```

You should see:
```
╔════════════════════════════════════════╗
║  E-Mart Backend Server                 ║
║  Server running on port 5000           ║
║  Environment: development              ║
╚════════════════════════════════════════╝
```

## Test Database Connection

Visit in your browser:
- Health check: `http://localhost:5000/health`
- Database test: `http://localhost:5000/api/db-test`

## API Endpoints

### Products
- `GET /api/products` - Get all products (with pagination)
- `GET /api/products?limit=20&offset=0` - Paginate products
- `GET /api/products/:id` - Get single product
- `GET /api/products/search?q=iphone` - Search products
- `GET /api/category/:category` - Get products by category
- `GET /api/categories` - Get all categories

## Connect Frontend to Backend

In your React components, update API calls:

```javascript
// Example: Fetch products from backend
const fetchProducts = async () => {
  const response = await fetch('http://localhost:5000/api/products');
  const data = await response.json();
  return data;
};
```

## Running Both Frontend & Backend

**Terminal 1 - Backend:**
```bash
cd server
npm start
```

**Terminal 2 - Frontend:**
```bash
npm run dev
```

## Security Notes

⚠️ **Important:**
- Never commit `.env` file to Git
- Use `.env.example` as template for new environments
- Change password in `.env` for production
- Keep PostgreSQL password secure

## Troubleshooting

### "Connection refused" error
- Make sure PostgreSQL is running
- Check DB_HOST, DB_PORT, DB_USER, DB_PASSWORD in .env

### "Database 'emart' does not exist"
- Run: `createdb -U postgres emart`
- Or create it in PostgreSQL GUI

### Port 5000 already in use
- Change PORT in `.env` to another port (5001, 5002, etc.)

## Database Schema

### Products Table
```
id (INT) - Primary key
product (VARCHAR) - Product name
category (VARCHAR) - Category name
company (VARCHAR) - Company/Manufacturer
brand (VARCHAR) - Brand name
model (VARCHAR) - Model name
image (VARCHAR) - Image URL
price (DECIMAL) - Product price
description (TEXT) - Product description
created_at (TIMESTAMP) - Creation time
updated_at (TIMESTAMP) - Last update time
```

## Next Steps

1. Load your existing product data into the database
2. Update React components to fetch from API
3. Set up authentication (optional)
4. Deploy to production server
