import { Request, Response } from 'express';
import Review from '../models/Review';
import { AuthRequest } from '../middleware/auth';

export const getAllReviews = async (req: Request, res: Response): Promise<void> => {
  try {
    const { approved, featured } = req.query;
    const filter: any = {};
    if (approved !== undefined) filter.approved = approved === 'true';
    if (featured !== undefined) filter.featured = featured === 'true';
    const reviews = await Review.find(filter).populate('author', 'name avatar').sort({ createdAt: -1 });
    res.json({ success: true, count: reviews.length, reviews });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error });
  }
};

export const createReview = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const review = await Review.create({ ...req.body, author: req.user?.id });
    res.status(201).json({ success: true, review });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error });
  }
};

export const approveReview = async (req: Request, res: Response): Promise<void> => {
  try {
    const review = await Review.findByIdAndUpdate(req.params.id, { approved: true }, { new: true });
    if (!review) { res.status(404).json({ success: false, message: 'Review not found' }); return; }
    res.json({ success: true, review });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error });
  }
};

export const deleteReview = async (req: Request, res: Response): Promise<void> => {
  try {
    await Review.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Review deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error });
  }
};
