import express from 'express';
import  userController from '../controllers/user.js';
import { auth } from '../middleware/auth.js';

const router = express.Router();

router.post('/user/register', userController.register);
router.post('/user/login', userController.login);
router.post('/user/logout', auth, userController.logout);
router.get('/user/profile', auth, userController.getUserProfile);
router.put('/user/update', auth, userController.updateUserProfile);
export default router;

