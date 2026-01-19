import Order from "../models/Order.js";
import Product from "../models/Product.js";
import Cart from "../models/Cart.js";
import User from "../models/User.js";
class OrderController {
    // Place order from cart
    async placeOrder(req, res) {
        try {
            const userId = req.user.id;
            const { shippingAddress } = req.body;
            // Get user's cart
              const user = await User.findById(userId);
            const cart = await Cart.findOne({ user: userId }).populate("products.product");
            if (!cart || cart.products.length === 0) {
                return res.status(400).json({ message: "Cart is empty" });
            }

            let totalAmount = 0;
            const products = [];

            for (const item of cart.products) {
                const product = item.product;
                if (!product || product.stock < item.quantity) {
                    return res.status(400).json({ message: `Insufficient stock for ${product.name}` });
                }

                totalAmount += product.price * item.quantity;
                products.push({
                    productId: product._id,
                    quantity: item.quantity,
                    price: product.price,
                });

                // Update product stock
                product.stock -= item.quantity;
                await product.save();
            }

            // Create order
            const order = await Order.create({
                userId,
                userName: user.firstname + ' ' + user.lastname,
                userEmail: user.email,
                userPhone: user.phone,
                userAddress: user.postalAddress,
                userCity: user.city,
                userPostalCode: user.zip,
                userCountry: user.country,
                paymentStatus: "paid",
                orderStatus: "pending",
                
                products,
                totalAmount,
                shippingAddress,
                month: new Date().toLocaleString("default", { month: "long" }),
                year: new Date().getFullYear(),
            });

            // Clear cart
            cart.products = [];
            await cart.save();

            return res.status(201).json({ order });
        } catch (error) {
            console.log(error);
            return res.status(500).json({ message: "Internal server error" });
        }
    }

    // Get user's orders 
    async getUserOrders(req, res) {
        try {
            const userId = req.user.id;
            const orders = await Order.find({ userId }).populate("products.productId").sort({ createdAt: -1 });
            return res.status(200).json({ orders });
        } catch (error) {
            console.log(error);
            return res.status(500).json({ message: "Internal server error" });
        }
    }
    async getOrderById(req, res) {
        try {
            const order = await Order.findById(req.params.id).populate("products.productId userId");
            if (!order) {
                return res.status(404).json({ message: "Order not found" });
            }
            return res.status(200).json({ order });
        } catch (error) {
            console.log(error);
            return res.status(500).json({ message: "Internal server error" });
        }
    }

    // Update order status (Admin only)
    async updateOrderStatus(req, res) {
        try {
            const { status } = req.body;
            const order = await Order.findById(req.params.id);
            if (!order) {
                return res.status(404).json({ message: "Order not found" });
            }
            // Gate status updates until payment is received, except allow cancel
            if (order.paymentStatus !== 'paid' && status !== 'cancelled') {
                return res.status(400).json({ message: 'Cannot update order status until payment is received' });
            }
            order.status = status;
            await order.save();
            return res.status(200).json({ order });
        } catch (error) {
            console.log(error);
            return res.status(500).json({ message: "Internal server error" });
        }
    }

    // Cancel order (User only, if pending)
    async cancelOrder(req, res) {
        try {
            const userId = req.user.id;
            const order = await Order.findOne({ _id: req.params.id, userId, status: "pending" });
            if (!order) {
                return res.status(400).json({ message: "Order not found or cannot be cancelled" });
            }
            order.status = "cancelled";
            await order.save();
            return res.status(200).json({ order });
        } catch (error) {
            console.log(error);
            return res.status(500).json({ message: "Internal server error" });
        }
    }

    // Get all orders (Admin only)
    async getAllOrders(req, res) {
        try {
            const orders = await Order.find().populate("products.productId userId").sort({ createdAt: -1 });
            return res.status(200).json({ orders });
        } catch (error) {
            console.log(error);
            return res.status(500).json({ message: "Internal server error" });
        }
    }

}

export default new OrderController();