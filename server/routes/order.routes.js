import express from 'express';
import { auth } from '../middleware/auth.js';
import OrderController from '../controllers/order.js';

const router = express.Router();


// Place order from cart (User only)
router.post('/order/place', auth, OrderController.placeOrder);

// Get user's orders (User only)
router.get('/order/my-orders', auth, OrderController.getUserOrders);

// Get all orders (Admin only) - MUST come before /order/:id route
router.get('/order/all', auth,  OrderController.getAllOrders);

// Get order by ID (User or Admin) - This should come after specific routes
router.get('/order/:id', auth, OrderController.getOrderById);

// Update order status (Admin only)
router.put('/order/update/:id', auth,  OrderController.updateOrderStatus);

// Cancel order (User only)
router.put('/order/cancel/:id', auth, OrderController.cancelOrder);

export default router;
