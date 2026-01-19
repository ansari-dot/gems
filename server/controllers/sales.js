import Sales from "../models/Sales.js";
import Order from "../models/Order.js";
class SalesController {

    async recordSale(req, res) {
        const orderId = req.params.id
        const order = await Order.findById(orderId).populate("userId");

        if (order && order.paymentStatus === "paid") {
            const sale = new Sales({
                orderId: order._id,
                userId: order.userId,
                totalAmount: order.totalAmount,
                month: new Date().toLocaleString("default", { month: "long" }),
                year: new Date().getFullYear(),
            });
            await sale.save();
        }
    }
    async getAllRecord(req, res) {
        try {
            const records = await Sales.find();
            if (!records) {

                res.json({
                    message: "no records founds",
                    success: false
                })
            }
            res.json({
                records,
                message: "All records"
            })
        } catch (error) {
            console.log(err)
            res.status(500).json({
                message: "Internal Server Error"
            })
        }
    }

}