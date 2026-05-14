import { Router } from 'express';
import { getAllPets, getPetById, createPet, updatePet, deletePet, uploadPetImage, addMedicalRecord, addVaccine, getMyPets } from '../controllers/petController';
import { protect, adminOnly } from '../middleware/auth';
import { upload } from '../middleware/upload';

const router = Router();

router.get('/', protect, adminOnly, getAllPets);
router.get('/my-pets', protect, getMyPets);
router.get('/:id', protect, getPetById);
router.post('/', protect, createPet);
router.put('/:id', protect, updatePet);
router.delete('/:id', protect, adminOnly, deletePet);
router.post('/:id/image', protect, upload.single('image'), uploadPetImage);
router.post('/:id/medical', protect, adminOnly, addMedicalRecord);
router.post('/:id/vaccine', protect, adminOnly, addVaccine);

export default router;
