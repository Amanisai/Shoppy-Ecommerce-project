import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import routes from './routes.js';
import pool from './db.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'Server is running', timestamp: new Date().toISOString() });
});

// API routes
app.use('/api', routes);

// Database connection test
app.get('/api/db-test', async (req, res) => {
  try {
    const result = await pool.query('SELECT NOW()');
    res.json({
      status: 'Connected to PostgreSQL',
      timestamp: result.rows[0].now
    });
  } catch (error) {
    res.status(500).json({
      status: 'Database connection failed',
      error: error.message
    });
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({
    error: 'Internal server error',
    message: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Start server
app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════╗
║  E-Mart Backend Server                 ║
║  Server running on port ${PORT}          ║
║  Environment: ${process.env.NODE_ENV}        ║
╚════════════════════════════════════════╝

API Endpoints:
  GET  http://localhost:${PORT}/health
  GET  http://localhost:${PORT}/api/products
  GET  http://localhost:${PORT}/api/products/:id
  GET  http://localhost:${PORT}/api/products/search?q=query
  GET  http://localhost:${PORT}/api/categories
  GET  http://localhost:${PORT}/api/category/:category
  GET  http://localhost:${PORT}/api/db-test

Database: PostgreSQL (${process.env.DB_HOST}:${process.env.DB_PORT}/${process.env.DB_NAME})
  `);
});

export default app;
