import express from 'express';
import { auth } from '../middleware/auth.js';
import CartController from '../controllers/cart.js';
const router = express.Router();

router.post('/cart/add', auth, CartController.addToCart);
router.post('/cart/remove', auth, CartController.removeFromCart);
router.post('/cart/increase', auth, CartController.increaseItemFromCart);
router.post('/cart/decrease', auth, CartController.decreaseItemFromCart);
router.get('/cart', auth, CartController.getCart);
router.post('/cart/clear', auth, CartController.clearCart);
router.post('/cart/update', auth, CartController.updateCart);

export default router;
