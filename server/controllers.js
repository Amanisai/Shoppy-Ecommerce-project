import pool from './db.js';

// Get all products from a category
export const getProductsByCategory = async (req, res) => {
  try {
    const { category } = req.params;
    const query = `
      SELECT * FROM products 
      WHERE category = $1 
      ORDER BY id ASC
    `;
    const result = await pool.query(query, [category]);
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({ error: 'Failed to fetch products' });
  }
};

// Get single product by ID
export const getProductById = async (req, res) => {
  try {
    const { id } = req.params;
    const query = `
      SELECT * FROM products WHERE id = $1
    `;
    const result = await pool.query(query, [id]);
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Product not found' });
    }
    
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error fetching product:', error);
    res.status(500).json({ error: 'Failed to fetch product' });
  }
};

// Get all products (for search/browse)
export const getAllProducts = async (req, res) => {
  try {
    const { limit = 50, offset = 0 } = req.query;
    const query = `
      SELECT * FROM products 
      ORDER BY id ASC 
      LIMIT $1 OFFSET $2
    `;
    const result = await pool.query(query, [limit, offset]);
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching all products:', error);
    res.status(500).json({ error: 'Failed to fetch products' });
  }
};

// Search products
export const searchProducts = async (req, res) => {
  try {
    const { q } = req.query;
    
    if (!q || q.trim().length === 0) {
      return res.status(400).json({ error: 'Search query required' });
    }
    
    const searchQuery = `%${q}%`;
    const query = `
      SELECT * FROM products 
      WHERE product ILIKE $1 
         OR model ILIKE $1 
         OR company ILIKE $1 
         OR brand ILIKE $1
      ORDER BY id ASC
    `;
    const result = await pool.query(query, [searchQuery]);
    res.json(result.rows);
  } catch (error) {
    console.error('Error searching products:', error);
    res.status(500).json({ error: 'Failed to search products' });
  }
};

// Get product categories
export const getCategories = async (req, res) => {
  try {
    const query = `
      SELECT DISTINCT category FROM products 
      ORDER BY category ASC
    `;
    const result = await pool.query(query);
    res.json(result.rows.map(row => row.category));
  } catch (error) {
    console.error('Error fetching categories:', error);
    res.status(500).json({ error: 'Failed to fetch categories' });
  }
};
