import { Request, Response } from 'express';
import Service from '../models/Service';

export const getAllServices = async (req: Request, res: Response): Promise<void> => {
  try {
    const { category, featured } = req.query;
    const filter: any = { isActive: true };
    if (category) filter.category = category;
    if (featured !== undefined) filter.featured = featured === 'true';
    const services = await Service.find(filter).sort({ featured: -1, name: 1 });
    res.json({ success: true, count: services.length, services });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error });
  }
};

export const getServiceById = async (req: Request, res: Response): Promise<void> => {
  try {
    const service = await Service.findById(req.params.id);
    if (!service) { res.status(404).json({ success: false, message: 'Service not found' }); return; }
    res.json({ success: true, service });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error });
  }
};

export const createService = async (req: Request, res: Response): Promise<void> => {
  try {
    const service = await Service.create(req.body);
    res.status(201).json({ success: true, service });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error });
  }
};

export const updateService = async (req: Request, res: Response): Promise<void> => {
  try {
    const service = await Service.findByIdAndUpdate(req.params.id, { $set: req.body }, { new: true, runValidators: true });
    if (!service) { res.status(404).json({ success: false, message: 'Service not found' }); return; }
    res.json({ success: true, service });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error });
  }
};

export const deleteService = async (req: Request, res: Response): Promise<void> => {
  try {
    await Service.findByIdAndUpdate(req.params.id, { isActive: false });
    res.json({ success: true, message: 'Service deactivated' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error });
  }
};
