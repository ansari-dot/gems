import Cart from "../models/Cart.js";
class CartController {
    // addtocart 
    async addToCart(req,res){
        try {
            const {productId,quantity} = req.body;
            const cart = await Cart.findOne({user:req.user.id});
            if(!cart){
                const newCart = await Cart.create({user:req.user.id,products:[{product:productId,quantity}]});
                return res.status(201).json({newCart});
            }
            const productIndex = cart.products.findIndex((product)=>product.product.toString() === productId);
            if(productIndex === -1){
                cart.products.push({product:productId,quantity});
            }else{
                cart.products[productIndex].quantity += quantity;
            }
            await cart.save();
            return res.status(200).json({cart});
        } catch (error) {
            console.log(error)
            return res.status(500).json({ message: "Internal server error" });
        }
    }
    // remove from cart
    async removeFromCart(req,res){
        try {
            const {productId} = req.body;
            const cart = await Cart.findOne({user:req.user.id});
            if(!cart){
                return res.status(400).json({message:"Cart not found"});
            }
            const productIndex = cart.products.findIndex((product)=>product.product.toString() === productId);
            if(productIndex === -1){
                return res.status(400).json({message:"Product not found"});
            }
            cart.products.splice(productIndex,1);
            await cart.save();
            return res.status(200).json({cart});
        } catch (error) {
            console.log(error)
            return res.status(500).json({ message: "Internal server error" });
        }
    }
    // incrase item from cart
    async increaseItemFromCart(req,res){
        try {
            const {productId} = req.body;
            const cart = await Cart.findOne({user:req.user.id});
            if(!cart){
                return res.status(400).json({message:"Cart not found"});
            }
            const productIndex = cart.products.findIndex((product)=>product.product.toString() === productId);
            if(productIndex === -1){
                return res.status(400).json({message:"Product not found"});
            }
            cart.products[productIndex].quantity += 1;
            await cart.save();
            return res.status(200).json({cart});
        } catch (error) {
            console.log(error)
            return res.status(500).json({ message: "Internal server error" });
        }
    }
    // decrase item from cart
    async decreaseItemFromCart(req,res){
        try {
            const {productId} = req.body;
            const cart = await Cart.findOne({user:req.user.id});
            if(!cart){
                return res.status(400).json({message:"Cart not found"});
            }
            const productIndex = cart.products.findIndex((product)=>product.product.toString() === productId);
            if(productIndex === -1){
                return res.status(400).json({message:"Product not found"});
            }
            cart.products[productIndex].quantity -= 1;
            await cart.save();
            return res.status(200).json({cart});
        } catch (error) {
            console.log(error)
            return res.status(500).json({ message: "Internal server error" });
        }
    }    
    // get cart
    async getCart(req,res){
        try {
            const cart = await Cart.findOne({user:req.user.id}).populate('products.product');
            return res.status(200).json({cart});
        } catch (error) {
            console.log(error)
            return res.status(500).json({ message: "Internal server error" });
        }
    }
// clear cart
    async clearCart(req,res){
        try {
            const cart = await Cart.findOne({user:req.user.id});
            if(!cart){
                return res.status(400).json({message:"Cart not found"});
            }
            cart.products = [];
            await cart.save();
            return res.status(200).json({cart});
        } catch (error) {
            console.log(error)
            return res.status(500).json({ message: "Internal server error" });
        }
    }    
   
}
export default new CartController();