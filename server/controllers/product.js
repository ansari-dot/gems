import Product from "../models/Product.js";
import Admin from "../models/Admin.js";
class ProductController {
    // to add product
    async createProduct(req, res) {
        try {
             const userId =  req.user.id;
             const user = await Admin.findById(userId);
             if(!user){
                 return res.status(400).json({message:"User not found"});
             }

               
             const {name, description, price, category, stock,} = req.body;
               const image =  req.file ? req.file.filename : '';
            const product = await Product.create({name, description, price, category, stock, image});
            await product.save();
            return res.status(201).json({product});
        } catch (error) {
            console.log(error)
            return res.status(500).json({message:"Internal server error"});
        }
    }
    // to get allproduct
    async getAllProduct(req, res) {
        try {
            const products = await Product.find();
            return res.status(200).json({products});
        } catch (error) {
            console.log(error)
            return res.status(500).json({message:"Internal server error"});
        }
    }
    // to delete the product (admin only);
    async deleteProduct(req, res) {
        try {
            const userId =  req.user.id;
            const user = await Admin.findById(userId);
            if(!user){
                return res.status(400).json({message:"User not found"});
            }
            const product = await Product.findByIdAndDelete(req.params.id);
            return res.status(200).json({product});
        } catch (error) {
            console.log(error)
            return res.status(500).json({message:"Internal server error"});
        }
    }
    // to update the product (admin only)
    async updateProduct(req, res) {
        try {
            const userId =  req.user.id;
            const user = await Admin.findById(userId);
            if(!user){
                return res.status(400).json({message:"User not found"});
            }
            
            // Handle image update if a new image is uploaded
            const updateData = { ...req.body };
            if (req.file) {
                updateData.image = req.file.filename;
            }
            
            const product = await Product.findByIdAndUpdate(req.params.id, updateData, {new: true});
              await product.save();
            return res.status(200).json({product});
        } catch (error) {
            console.log(error)
            return res.status(500).json({message:"Internal server error"});
        }
    }
    // to get the product by id
    async getProductById(req, res) {
        try {
            const product = await Product.findById(req.params.id);
            return res.status(200).json({product});
        } catch (error) {
            console.log(error)
            return res.status(500).json({message:"Internal server error"});
        }
    }
    // search by name 
    async searchProductByName(req, res) {
        try {
            const products = await Product.find({name: {$regex: req.params.name, $options: "i"}});
            return res.status(200).json({products});
        } catch (error) {
            console.log(error)
            return res.status(500).json({message:"Internal server error"});
        }
    }
    // search by category
    async searchProductByCategory(req, res) {
        try {
            const products = await Product.find({category: req.params.category});
            return res.status(200).json({products});
        } catch (error) {
            console.log(error)
            return res.status(500).json({message:"Internal server error"});
        }
    }
    // search by price
    async searchProductByPrice(req, res) {
        try {
            const products = await Product.find({price: {$gte: req.params.price}});
            return res.status(200).json({products});
        } catch (error) {
            console.log(error)
            return res.status(500).json({message:"Internal server error"});
        }
    }

}

export default new ProductController();
