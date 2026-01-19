import express from 'express';
import ProductController from '../controllers/product.js';
import { uploadProduct } from '../utils/multer.js';
import { auth } from '../middleware/auth.js';

const router = express.Router();

router.post('/product/create', auth, uploadProduct.single('productImage'), ProductController.createProduct);

router.get('/product/all', ProductController.getAllProduct);

router.delete('/product/delete/:id', auth, ProductController.deleteProduct);

router.put('/product/update/:id', auth, uploadProduct.single('productImage'), ProductController.updateProduct);

router.get('/product/:id', ProductController.getProductById);

router.get('/product/search/name/:name', ProductController.searchProductByName);

router.get('/product/search/category/:category', ProductController.searchProductByCategory);

router.get('/product/search/price/:price', ProductController.searchProductByPrice);

export default router;
