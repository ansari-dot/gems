import Order from "../models/Order.js";
import Cart from "../models/Cart.js";
import User from "../models/User.js";

const PAYFAST_PROCESS_URL = "https://sandbox.payfast.co.za/eng/process";
const MERCHANT_ID = process.env.PAYFAST_MERCHANT_ID || "10039894";
const MERCHANT_KEY = process.env.PAYFAST_MERCHANT_KEY || "dez9ldrgqwfx7";
const RETURN_URL = process.env.PAYFAST_RETURN_URL || "http://localhost:5173/success";
const CANCEL_URL = process.env.PAYFAST_CANCEL_URL || "http://localhost:5173/cancel";
const NOTIFY_URL = process.env.PAYFAST_NOTIFY_URL || "http://localhost:5000/api/payment/payfast/notify";

class PaymentController {
  // Create pending order from cart and return PayFast fields
  async payfastInitiate(req, res) {
    try {
      const userId = req.user.id;

      const cart = await Cart.findOne({ user: userId }).populate("products.product");
      if (!cart || cart.products.length === 0) {
        return res.status(400).json({ message: "Cart is empty" });
      }

      let totalAmount = 0;
      const products = [];
      for (const item of cart.products) {
        const product = item.product;
        if (!product || product.stock < item.quantity) {
          return res.status(400).json({ message: `Insufficient stock for ${product?.name || 'item'}` });
        }
        totalAmount += product.price * item.quantity;
        products.push({
          productId: product._id,
          quantity: item.quantity,
          price: product.price,
        });
      }

      // Build shipping details from body or user profile
      const user = await User.findById(userId);
      const s = req.body || {};
      const shipping = {
        shippingName: s.shippingName || `${user?.firstname || ''} ${user?.lastname || ''}`.trim(),
        shippingPhone: s.shippingPhone || user?.phone || '',
        shippingAddressLine1: s.shippingAddressLine1 || user?.postalAddress || '',
        shippingAddressLine2: s.shippingAddressLine2 || '',
        shippingCity: s.shippingCity || user?.city || '',
        shippingState: s.shippingState || user?.state || '',
        shippingPostalCode: s.shippingPostalCode || user?.zip || '',
        shippingCountry: s.shippingCountry || user?.country || '',
        shippingAddress: s.shippingAddress || user?.postalAddress || '',
      };

      // Create pending order (do not decrement stock yet to avoid locking)
      const order = await Order.create({
        userId,
        products,
        totalAmount,
        ...shipping,
        paymentStatus: 'pending',
        status: 'pending',
        paymentGateway: 'payfast',
      });

      // Prepare PayFast fields
      const fields = {
        merchant_id: MERCHANT_ID,
        merchant_key: MERCHANT_KEY,
        return_url: `${RETURN_URL}?orderId=${order._id}`,
        cancel_url: `${CANCEL_URL}?orderId=${order._id}`,
        notify_url: NOTIFY_URL,
        amount: totalAmount.toFixed(2),
        item_name: `Order ${order._id}`,
        // Use m_payment_id to link back to our order
        m_payment_id: String(order._id),
        custom_str1: String(userId),
      };

      return res.status(200).json({ processUrl: PAYFAST_PROCESS_URL, fields, orderId: order._id });
    } catch (error) {
      console.error(error);
      return res.status(500).json({ message: 'Failed to initiate payment' });
    }
  }

  // PayFast server-to-server notification
  async payfastNotify(req, res) {
    try {
      // PayFast sends urlencoded body
      const data = req.body || {};
      const orderId = data['m_payment_id'];
      const paymentStatus = data['payment_status']; // COMPLETE, CANCELLED, FAILED
      const pfPaymentId = data['pf_payment_id'];

      if (!orderId) {
        return res.status(400).send('Missing order id');
      }

      const order = await Order.findById(orderId);
      if (!order) {
        return res.status(404).send('Order not found');
      }

      // Minimal handling without full signature validation (sandbox/testing)
      if (paymentStatus === 'COMPLETE') {
        order.paymentStatus = 'paid';
        order.status = 'confirmed';
        order.paymentReference = pfPaymentId || '';
        order.paymentData = data;
        await order.save();

        // Decrement stock and clear cart after successful payment
        const cart = await Cart.findOne({ user: order.userId }).populate("products.product");
        if (cart && cart.products.length) {
          for (const item of cart.products) {
            const p = item.product;
            if (p) {
              p.stock = Math.max(0, (p.stock || 0) - item.quantity);
              await p.save();
            }
          }
          cart.products = [];
          await cart.save();
        }
      } else if (paymentStatus === 'CANCELLED' || paymentStatus === 'FAILED') {
        // Treat both CANCELLED and FAILED as a failed payment and cancel the order
        order.paymentStatus = 'failed';
        order.status = 'cancelled';
        order.paymentReference = pfPaymentId || '';
        order.paymentData = data;
        await order.save();
      }

      // Respond 200 OK so PayFast stops retrying
      return res.status(200).send('OK');
    } catch (error) {
      console.error('Notify error', error);
      return res.status(500).send('Server error');
    }
  }
}

export default new PaymentController();
