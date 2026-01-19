import Product from '../models/Product.js';
import Orders from '../models/Order.js';
import Admin from '../models/Admin.js'
class DashboardController {
    // A method to get all dashboard data (products, users, revenue)
    static async getAllProducts(req, res) {
        try {
            const userId = req.user.id;
            const admin = await Admin.findById(userId);

            if (!admin) {
                return res.status(404).json({
                    message: "Admin not found",
                    success: false,
                });
            }

            // Get all products
            const products = await Product.find();

            // Get all users
            const users = await User.find();

            // Get all orders
            const orders = await Order.find();

            // Calculate total revenue
            let totalAmount = 0;
            for (const order of orders) {
                totalAmount += order.totalAmount;
            }

            // Send one combined response
            res.status(200).json({
                message: "Dashboard data retrieved successfully",
                success: true,
                data: {
                    totalProducts: products.length,
                    totalUsers: users.length,
                    totalOrders: orders.length,
                    totalRevenue: totalAmount,
                },
            });

        } catch (err) {
            console.error(err);
            res.status(500).json({
                message: "Internal Server Error",
                success: false,
            });
        }
    }

    // Controller method to get sales overview (sale, month, orders)
    static async getGraphData(req, res) {
        try {
            const orders = await Orders.find();

            const graphData = {};

            orders.forEach(order => {
                const month = order.month;
                const year = order.year;

                const key = `${month}-${year}`;
                if (!graphData[key]) {
                    graphData[key] = {
                        totalSales: 0,
                        ordersCount: 0
                    };
                }

                graphData[key].totalSales += order.totalAmount;
                graphData[key].ordersCount += 1;
            });

            const result = Object.keys(graphData).map(key => ({
                month: key,
                totalSales: graphData[key].totalSales,
                ordersCount: graphData[key].ordersCount
            }));

            res.status(200).json({
                success: true,
                data: result
            });

        } catch (err) {
            console.log(err);
            res.status(500).json({
                message: "Internal Server Error",
                success: false
            });
        }
    }








}
export default new DashboardController();