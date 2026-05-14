import { Router } from 'express';
import { getAllPosts, getPostBySlug, createPost, updatePost, deletePost, uploadCoverImage } from '../controllers/blogController';
import { protect, adminOnly } from '../middleware/auth';
import { upload } from '../middleware/upload';

const router = Router();

router.get('/', getAllPosts);
router.get('/:slug', getPostBySlug);
router.post('/', protect, adminOnly, createPost);
router.put('/:id', protect, adminOnly, updatePost);
router.delete('/:id', protect, adminOnly, deletePost);
router.post('/:id/cover', protect, adminOnly, upload.single('cover'), uploadCoverImage);

export default router;
