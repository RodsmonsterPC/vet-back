import { Router } from 'express';
import { register, login, getMe, getAllUsers, updateProfile } from '../controllers/authController';
import { protect, adminOnly } from '../middleware/auth';

const router = Router();

router.post('/register', register);
router.post('/login', login);
router.get('/me', protect, getMe);
router.put('/me', protect, updateProfile);
router.get('/users', protect, adminOnly, getAllUsers);

export default router;
