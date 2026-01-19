import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    products: [{
        productId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Product",
            required: true,
        },
        quantity: {
            type: Number,
            required: true,
            min: 1,
        },
        price: {
            type: Number,
            required: true,
        },
    }, ],
    totalAmount: {
        type: Number,
        required: true,
    },
    status: {
        type: String,
        enum: ["pending", "confirmed", "shipped", "delivered", "cancelled"],
        default: "pending",
    },
    // Shipping details
    shippingName: { type: String },
    shippingPhone: { type: String },
    shippingAddressLine1: { type: String },
    shippingAddressLine2: { type: String },
    shippingCity: { type: String },
    shippingState: { type: String },
    shippingPostalCode: { type: String },
    shippingCountry: { type: String },
    // Backward compatibility
    shippingAddress: { type: String },
    paymentStatus: {
        type: String,
        enum: ["pending", "paid", "failed"],
        default: "pending",
    },
    paymentGateway: {
        type: String,
        default: 'payfast',
    },
    paymentReference: {
        type: String,
    },
    paymentData: {
        type: Object,
        default: {},
    },
    month: {
        type: String,
        required: true,
        default: () => new Date().toLocaleString("default", { month: "long" }),
    },
    year: {
        type: Number,
        required: true,
        default: () => new Date().getFullYear(),
    },
}, { timestamps: true });

const Order = mongoose.model("Order", orderSchema);
export default Order;