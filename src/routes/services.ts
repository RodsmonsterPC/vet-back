import { Router } from 'express';
import { getAllServices, getServiceById, createService, updateService, deleteService } from '../controllers/serviceController';
import { protect, adminOnly } from '../middleware/auth';

const router = Router();

router.get('/', getAllServices);
router.get('/:id', getServiceById);
router.post('/', protect, adminOnly, createService);
router.put('/:id', protect, adminOnly, updateService);
router.delete('/:id', protect, adminOnly, deleteService);

export default router;
