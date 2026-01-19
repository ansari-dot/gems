import AdminController from '../controllers/admin.js';
import express from 'express';
import { auth } from '../middleware/auth.js';
const router = express.Router();

router.post('/admin/create', AdminController.createAdmin);
router.post('/admin/login', AdminController.loginAdmin);
router.post('/admin/logout', auth, AdminController.logoutAdmin);
router.post('/admin/update', auth, AdminController.updateAdminProfile);

export default router;

