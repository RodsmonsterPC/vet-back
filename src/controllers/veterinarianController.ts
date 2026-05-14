import { Request, Response } from 'express';
import Veterinarian from '../models/Veterinarian';
import cloudinary from '../config/cloudinary';

export const getAllVets = async (req: Request, res: Response): Promise<void> => {
  try {
    const { specialty } = req.query;
    const filter: any = { isActive: true };
    if (specialty) filter.specialty = specialty;
    const vets = await Veterinarian.find(filter).sort({ rating: -1 });
    res.json({ success: true, count: vets.length, veterinarians: vets });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error });
  }
};

export const getVetById = async (req: Request, res: Response): Promise<void> => {
  try {
    const vet = await Veterinarian.findById(req.params.id);
    if (!vet) { res.status(404).json({ success: false, message: 'Veterinarian not found' }); return; }
    res.json({ success: true, veterinarian: vet });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error });
  }
};

export const createVet = async (req: Request, res: Response): Promise<void> => {
  try {
    const vet = await Veterinarian.create(req.body);
    res.status(201).json({ success: true, veterinarian: vet });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error });
  }
};

export const updateVet = async (req: Request, res: Response): Promise<void> => {
  try {
    const vet = await Veterinarian.findByIdAndUpdate(req.params.id, { $set: req.body }, { new: true, runValidators: true });
    if (!vet) { res.status(404).json({ success: false, message: 'Veterinarian not found' }); return; }
    res.json({ success: true, veterinarian: vet });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error });
  }
};

export const deleteVet = async (req: Request, res: Response): Promise<void> => {
  try {
    await Veterinarian.findByIdAndUpdate(req.params.id, { isActive: false });
    res.json({ success: true, message: 'Veterinarian deactivated' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error });
  }
};

export const uploadVetAvatar = async (req: Request, res: Response): Promise<void> => {
  try {
    if (!req.file) { res.status(400).json({ success: false, message: 'No file provided' }); return; }
    const b64 = Buffer.from(req.file.buffer).toString('base64');
    const dataURI = `data:${req.file.mimetype};base64,${b64}`;
    const result = await cloudinary.uploader.upload(dataURI, { folder: 'petcare/vets', transformation: [{ width: 400, height: 400, crop: 'fill' }] });
    const vet = await Veterinarian.findByIdAndUpdate(req.params.id, { avatar: result.secure_url }, { new: true });
    res.json({ success: true, avatarUrl: result.secure_url, veterinarian: vet });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error });
  }
};
