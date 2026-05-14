import { Router } from 'express';
import { getAllVets, getVetById, createVet, updateVet, deleteVet, uploadVetAvatar } from '../controllers/veterinarianController';
import { protect, adminOnly } from '../middleware/auth';
import { upload } from '../middleware/upload';

const router = Router();

router.get('/', getAllVets);
router.get('/:id', getVetById);
router.post('/', protect, adminOnly, createVet);
router.put('/:id', protect, adminOnly, updateVet);
router.delete('/:id', protect, adminOnly, deleteVet);
router.post('/:id/avatar', protect, adminOnly, upload.single('avatar'), uploadVetAvatar);

export default router;
