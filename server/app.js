import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import userRoutes from "./routes/user.routes.js";
import adminRoutes from "./routes/admin.routes.js";
import cartRoutes from "./routes/cart.routes.js";
import contactRoutes from "./routes/contact.routes.js";
import productRoutes from "./routes/product.routes.js";
import testimonialRoutes from "./routes/testimonial.routes.js";
import teamRoutes from "./routes/team.routes.js";
import orderRoutes from "./routes/order.routes.js";
import paymentRoutes from "./routes/payment.routes.js";
const app = express();
dotenv.config();


app.use(cors({
    origin: ['http://localhost:5173', 'http://localhost:5174', 'http://localhost:3000'],
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/uploads', express.static('uploads'));

app.get('/',(req,res)=>{
    res.send("Our API");
})
app.use('/api', userRoutes);
app.use('/api', adminRoutes);
app.use('/api', cartRoutes);
app.use('/api', contactRoutes);
app.use('/api', productRoutes);
app.use('/api', testimonialRoutes);
app.use('/api', teamRoutes);
app.use('/api', orderRoutes);
app.use('/api', paymentRoutes);
const PORT = process.env.PORT || 5000;
connectDB();
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
