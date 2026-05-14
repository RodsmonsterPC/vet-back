import { Request, Response } from 'express';
import BlogPost from '../models/BlogPost';
import cloudinary from '../config/cloudinary';
import { AuthRequest } from '../middleware/auth';

export const getAllPosts = async (req: Request, res: Response): Promise<void> => {
  try {
    const { published, featured, tag, page = 1, limit = 10 } = req.query;
    const filter: any = {};
    if (published !== undefined) filter.published = published === 'true';
    if (featured !== undefined) filter.featured = featured === 'true';
    if (tag) filter.tags = tag;
    const skip = (Number(page) - 1) * Number(limit);
    const [posts, total] = await Promise.all([
      BlogPost.find(filter).populate('author', 'name avatar').skip(skip).limit(Number(limit)).sort({ createdAt: -1 }),
      BlogPost.countDocuments(filter),
    ]);
    res.json({ success: true, count: posts.length, total, page: Number(page), posts });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error });
  }
};

export const getPostBySlug = async (req: Request, res: Response): Promise<void> => {
  try {
    const post = await BlogPost.findOneAndUpdate(
      { slug: req.params.slug, published: true },
      { $inc: { views: 1 } },
      { new: true }
    ).populate('author', 'name avatar');
    if (!post) { res.status(404).json({ success: false, message: 'Post not found' }); return; }
    res.json({ success: true, post });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error });
  }
};

export const createPost = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const post = await BlogPost.create({ ...req.body, author: req.user?.id });
    res.status(201).json({ success: true, post });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error });
  }
};

export const updatePost = async (req: Request, res: Response): Promise<void> => {
  try {
    const post = await BlogPost.findByIdAndUpdate(req.params.id, { $set: req.body }, { new: true });
    if (!post) { res.status(404).json({ success: false, message: 'Post not found' }); return; }
    res.json({ success: true, post });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error });
  }
};

export const deletePost = async (req: Request, res: Response): Promise<void> => {
  try {
    await BlogPost.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Post deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error });
  }
};

export const uploadCoverImage = async (req: Request, res: Response): Promise<void> => {
  try {
    if (!req.file) { res.status(400).json({ success: false, message: 'No file provided' }); return; }
    const b64 = Buffer.from(req.file.buffer).toString('base64');
    const dataURI = `data:${req.file.mimetype};base64,${b64}`;
    const result = await cloudinary.uploader.upload(dataURI, { folder: 'petcare/blog' });
    const post = await BlogPost.findByIdAndUpdate(req.params.id, { coverImage: result.secure_url }, { new: true });
    res.json({ success: true, coverImage: result.secure_url, post });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error });
  }
};
