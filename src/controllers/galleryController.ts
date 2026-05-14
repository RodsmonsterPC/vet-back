import { Request, Response } from 'express';
import Gallery from '../models/Gallery';
import cloudinary from '../config/cloudinary';

export const getAllGallery = async (req: Request, res: Response): Promise<void> => {
  try {
    const { category, featured } = req.query;
    const filter: any = { isActive: true };
    if (category) filter.category = category;
    if (featured !== undefined) filter.featured = featured === 'true';
    const items = await Gallery.find(filter).sort({ order: 1, createdAt: -1 });
    res.json({ success: true, count: items.length, gallery: items });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error });
  }
};

export const uploadGalleryImage = async (req: Request, res: Response): Promise<void> => {
  try {
    if (!req.file) { res.status(400).json({ success: false, message: 'No file provided' }); return; }
    const b64 = Buffer.from(req.file.buffer).toString('base64');
    const dataURI = `data:${req.file.mimetype};base64,${b64}`;
    const result = await cloudinary.uploader.upload(dataURI, { folder: 'petcare/gallery' });
    const item = await Gallery.create({ ...req.body, image: result.secure_url });
    res.status(201).json({ success: true, item });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error });
  }
};

export const updateGalleryItem = async (req: Request, res: Response): Promise<void> => {
  try {
    const item = await Gallery.findByIdAndUpdate(req.params.id, { $set: req.body }, { new: true });
    if (!item) { res.status(404).json({ success: false, message: 'Gallery item not found' }); return; }
    res.json({ success: true, item });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error });
  }
};

export const deleteGalleryItem = async (req: Request, res: Response): Promise<void> => {
  try {
    await Gallery.findByIdAndUpdate(req.params.id, { isActive: false });
    res.json({ success: true, message: 'Gallery item removed' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error });
  }
};
