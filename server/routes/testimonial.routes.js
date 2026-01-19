import express from 'express';
import { auth } from '../middleware/auth.js';
import TestimonialController from '../controllers/testimonial.js';
import { upload } from '../utils/multer.js';

const router = express.Router();

// Create testimonial (Admin only, with image)
router.post('/testimonial/create', auth, upload.single('testimonialImage'), TestimonialController.createTestimonial);

// Get all testimonials
router.get('/testimonial/all', TestimonialController.getAllTestimonials);

// Get testimonial by ID
router.get('/testimonial/:id', TestimonialController.getTestimonialById);

// Update testimonial (Admin only)
router.put('/testimonial/update/:id', auth, TestimonialController.updateTestimonial);

// Delete testimonial (Admin only)
router.delete('/testimonial/delete/:id', auth, TestimonialController.deleteTestimonial);

export default router;
