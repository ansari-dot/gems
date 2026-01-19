import express from 'express';
import { auth } from '../middleware/auth.js';
import ContactController from '../controllers/contact.js';
const router = express.Router();
// create contact
router.post('/contact/add',  ContactController.createContact);
// get all contact (Admin only)
router.get('/contact/all', auth,ContactController.getAllContact);
// delete contact (Admin only)
router.delete('/contact/delete/:id', auth,ContactController.deleteContact);
export default router;
