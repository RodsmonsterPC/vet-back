import { Router } from 'express';
import { getAllAppointments, getAppointmentById, createAppointment, updateAppointment, cancelAppointment, getMyAppointments, getDashboardStats } from '../controllers/appointmentController';
import { protect, adminOnly } from '../middleware/auth';

const router = Router();

router.get('/stats', protect, adminOnly, getDashboardStats);
router.get('/', protect, adminOnly, getAllAppointments);
router.get('/my', protect, getMyAppointments);
router.get('/:id', protect, getAppointmentById);
router.post('/', protect, createAppointment);
router.put('/:id', protect, updateAppointment);
router.patch('/:id/cancel', protect, cancelAppointment);

export default router;
