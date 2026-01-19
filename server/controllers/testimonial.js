import Testimonial from "../models/Testimonial.js";
import Admin from "../models/Admin.js";

class TestimonialController {
    // Create testimonial (Admin only)
    async createTestimonial(req, res) {
        try {
            const userId = req.user.id;
            const user = await Admin.findById(userId);
            if (!user) {
                return res.status(400).json({ message: "User not found" });
            }
            const { name, message, rating } = req.body;
            const image = req.file.filename;
            const testimonial = await Testimonial.create({ name, message, rating, image });
            await testimonial.save();
            return res.status(201).json({ testimonial });
        } catch (error) {
            console.log(error);
            return res.status(500).json({ message: "Internal server error" });
        }
    }

    // Get all testimonials
    async getAllTestimonials(req, res) {
        try {
            const testimonials = await Testimonial.find();
            return res.status(200).json({ testimonials });
        } catch (error) {
            console.log(error);
            return res.status(500).json({ message: "Internal server error" });
        }
    }

    // Get testimonial by ID
    async getTestimonialById(req, res) {
        try {
            const testimonial = await Testimonial.findById(req.params.id);
            if (!testimonial) {
                return res.status(404).json({ message: "Testimonial not found" });
            }
            return res.status(200).json({ testimonial });
        } catch (error) {
            console.log(error);
            return res.status(500).json({ message: "Internal server error" });
        }
    }

    // Update testimonial (Admin only)
    async updateTestimonial(req, res) {
        try {
            const userId = req.user.id;
            const user = await Admin.findById(userId);
            if (!user) {
                return res.status(400).json({ message: "User not found" });
            }
            const testimonial = await Testimonial.findByIdAndUpdate(req.params.id, req.body, { new: true });
            if (!testimonial) {
                return res.status(404).json({ message: "Testimonial not found" });
            }
            await testimonial.save();
            return res.status(200).json({ testimonial });
        } catch (error) {
            console.log(error);
            return res.status(500).json({ message: "Internal server error" });
        }
    }

    // Delete testimonial (Admin only)
    async deleteTestimonial(req, res) {
        try {
            const userId = req.user.id;
            const user = await Admin.findById(userId);
            if (!user) {
                return res.status(400).json({ message: "User not found" });
            }
            const testimonial = await Testimonial.findByIdAndDelete(req.params.id);
            if (!testimonial) {
                return res.status(404).json({ message: "Testimonial not found" });
            }
            return res.status(200).json({ message: "Testimonial deleted" });
        } catch (error) {
            console.log(error);
            return res.status(500).json({ message: "Internal server error" });
        }
    }
}

export default new TestimonialController();
