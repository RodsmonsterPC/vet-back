import { Router } from 'express';
import { getAllReviews, createReview, approveReview, deleteReview } from '../controllers/reviewController';
import { protect, adminOnly } from '../middleware/auth';

const router = Router();

router.get('/', getAllReviews);
router.post('/', protect, createReview);
router.patch('/:id/approve', protect, adminOnly, approveReview);
router.delete('/:id', protect, adminOnly, deleteReview);

export default router;
