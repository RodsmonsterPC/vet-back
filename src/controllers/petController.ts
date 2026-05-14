import { Request, Response } from 'express';
import Pet from '../models/Pet';
import cloudinary from '../config/cloudinary';
import { AuthRequest } from '../middleware/auth';

export const getAllPets = async (req: Request, res: Response): Promise<void> => {
  try {
    const { species, owner, page = 1, limit = 10 } = req.query;
    const filter: any = { isActive: true };
    if (species) filter.species = species;
    if (owner) filter.owner = owner;
    const skip = (Number(page) - 1) * Number(limit);
    const [pets, total] = await Promise.all([
      Pet.find(filter).populate('owner', 'name email phone').skip(skip).limit(Number(limit)).sort({ createdAt: -1 }),
      Pet.countDocuments(filter),
    ]);
    res.json({ success: true, count: pets.length, total, page: Number(page), pets });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error });
  }
};

export const getPetById = async (req: Request, res: Response): Promise<void> => {
  try {
    const pet = await Pet.findById(req.params.id).populate('owner', 'name email phone');
    if (!pet) { res.status(404).json({ success: false, message: 'Pet not found' }); return; }
    res.json({ success: true, pet });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error });
  }
};

export const createPet = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const pet = await Pet.create({ ...req.body, owner: req.user?.id });
    res.status(201).json({ success: true, pet });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error });
  }
};

export const updatePet = async (req: Request, res: Response): Promise<void> => {
  try {
    const pet = await Pet.findByIdAndUpdate(req.params.id, { $set: req.body }, { new: true, runValidators: true });
    if (!pet) { res.status(404).json({ success: false, message: 'Pet not found' }); return; }
    res.json({ success: true, pet });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error });
  }
};

export const deletePet = async (req: Request, res: Response): Promise<void> => {
  try {
    await Pet.findByIdAndUpdate(req.params.id, { isActive: false });
    res.json({ success: true, message: 'Pet deactivated' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error });
  }
};

export const uploadPetImage = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    if (!req.file) { res.status(400).json({ success: false, message: 'No file provided' }); return; }
    const b64 = Buffer.from(req.file.buffer).toString('base64');
    const dataURI = `data:${req.file.mimetype};base64,${b64}`;
    const result = await cloudinary.uploader.upload(dataURI, { folder: 'petcare/pets' });
    const pet = await Pet.findByIdAndUpdate(req.params.id, { $push: { images: result.secure_url } }, { new: true });
    res.json({ success: true, imageUrl: result.secure_url, pet });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error });
  }
};

export const addMedicalRecord = async (req: Request, res: Response): Promise<void> => {
  try {
    const pet = await Pet.findByIdAndUpdate(req.params.id, { $push: { medicalHistory: req.body } }, { new: true });
    if (!pet) { res.status(404).json({ success: false, message: 'Pet not found' }); return; }
    res.json({ success: true, pet });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error });
  }
};

export const addVaccine = async (req: Request, res: Response): Promise<void> => {
  try {
    const pet = await Pet.findByIdAndUpdate(req.params.id, { $push: { vaccines: req.body } }, { new: true });
    if (!pet) { res.status(404).json({ success: false, message: 'Pet not found' }); return; }
    res.json({ success: true, pet });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error });
  }
};

export const getMyPets = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const pets = await Pet.find({ owner: req.user?.id, isActive: true }).sort({ createdAt: -1 });
    res.json({ success: true, count: pets.length, pets });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error });
  }
};
