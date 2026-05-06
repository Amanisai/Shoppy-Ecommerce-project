-- Create products table for E-Mart
CREATE TABLE IF NOT EXISTS products (
  id SERIAL PRIMARY KEY,
  product VARCHAR(255) NOT NULL,
  category VARCHAR(100) NOT NULL,
  company VARCHAR(100),
  brand VARCHAR(100),
  model VARCHAR(100),
  image VARCHAR(255),
  price DECIMAL(10, 2),
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create index for faster queries
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category);
CREATE INDEX IF NOT EXISTS idx_products_brand ON products(brand);

-- Insert sample products (optional)
INSERT INTO products (product, category, company, brand, model, price, description, image)
VALUES 
  ('iPhone 15 Pro', 'mobiles', 'Apple', 'Apple', 'iPhone 15 Pro', 999.99, 'Latest Apple smartphone with advanced features', '/assets/Landing/B1/1.jpg'),
  ('Samsung Galaxy S24', 'mobiles', 'Samsung', 'Samsung', 'Galaxy S24', 899.99, 'Flagship Samsung smartphone', '/assets/Landing/B1/1.jpg'),
  ('MacBook Pro', 'computers', 'Apple', 'Apple', '14-inch M3', 1999.99, 'Professional laptop for creators', '/assets/Landing/B1/1.jpg'),
  ('Dell XPS 15', 'computers', 'Dell', 'Dell', 'XPS 15', 1499.99, 'High-performance laptop', '/assets/Landing/B1/1.jpg')
ON CONFLICT DO NOTHING;

-- Verify the table
SELECT * FROM products;
