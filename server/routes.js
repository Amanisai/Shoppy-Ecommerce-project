import express from 'express';
import * as controllers from './controllers.js';

const router = express.Router();

// Product routes
router.get('/products', controllers.getAllProducts);
router.get('/products/search', controllers.searchProducts);
router.get('/products/:id', controllers.getProductById);
router.get('/categories', controllers.getCategories);
router.get('/category/:category', controllers.getProductsByCategory);

export default router;
