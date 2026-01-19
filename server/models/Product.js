import mongoose from "mongoose";
import validator from "validator";

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        validator: {
            validator: validator.isAlpha,
            message: "Please enter a valid name"
        }
    },
    price: {
        type: Number,
        required: true,
        validator: {
            validator: validator.isNumeric,
            message: "Please enter a valid price"
        }
    },
    description: {
        type: String,
        required: true,
        validator: {
            validator: validator.isAlpha,
            message: "Please enter a valid description"
        }
    },
    category: {
        type: String,
        required: true,
        validator: {
            validator: validator.isAlpha,
            message: "Please enter a valid category"
        }
    },
    stock: {
        type: Number,
        required: true,
        validator: {
            validator: validator.isNumeric,
            message: "Please enter a valid stock"
        }
    },
    image: {
        type: String,
        required: true
    },
    colors: {
        type: [String],
        enum: ['black', 'blue'],
        required: true
    },
    size: {
        type: String,
        enum: ['X', 'XL', 'XXL', 'M', 'S'],
        required: true
    }


})

const Product = mongoose.model("Product", productSchema);
export default Product;