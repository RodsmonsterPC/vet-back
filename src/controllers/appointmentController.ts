import { Request, Response } from 'express';
import Appointment from '../models/Appointment';
import { AuthRequest } from '../middleware/auth';

export const getAllAppointments = async (req: Request, res: Response): Promise<void> => {
  try {
    const { status, veterinarian, date, page = 1, limit = 10 } = req.query;
    const filter: any = {};
    if (status) filter.status = status;
    if (veterinarian) filter.veterinarian = veterinarian;
    if (date) {
      const d = new Date(date as string);
      filter.date = { $gte: d, $lt: new Date(d.getTime() + 86400000) };
    }
    const skip = (Number(page) - 1) * Number(limit);
    const [appointments, total] = await Promise.all([
      Appointment.find(filter)
        .populate('pet', 'name species breed')
        .populate('owner', 'name email phone')
        .populate('veterinarian', 'name specialty')
        .populate('service', 'name price duration')
        .skip(skip).limit(Number(limit)).sort({ date: -1 }),
      Appointment.countDocuments(filter),
    ]);
    res.json({ success: true, count: appointments.length, total, page: Number(page), appointments });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error });
  }
};

export const getAppointmentById = async (req: Request, res: Response): Promise<void> => {
  try {
    const appt = await Appointment.findById(req.params.id)
      .populate('pet').populate('owner', 'name email phone')
      .populate('veterinarian').populate('service');
    if (!appt) { res.status(404).json({ success: false, message: 'Appointment not found' }); return; }
    res.json({ success: true, appointment: appt });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error });
  }
};

export const createAppointment = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const appointment = await Appointment.create({ ...req.body, owner: req.user?.id });
    res.status(201).json({ success: true, appointment });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error });
  }
};

export const updateAppointment = async (req: Request, res: Response): Promise<void> => {
  try {
    const appt = await Appointment.findByIdAndUpdate(req.params.id, { $set: req.body }, { new: true, runValidators: true });
    if (!appt) { res.status(404).json({ success: false, message: 'Appointment not found' }); return; }
    res.json({ success: true, appointment: appt });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error });
  }
};

export const cancelAppointment = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const appt = await Appointment.findByIdAndUpdate(req.params.id, { status: 'cancelled' }, { new: true });
    if (!appt) { res.status(404).json({ success: false, message: 'Appointment not found' }); return; }
    res.json({ success: true, appointment: appt });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error });
  }
};

export const getMyAppointments = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const appointments = await Appointment.find({ owner: req.user?.id })
      .populate('pet', 'name species').populate('veterinarian', 'name specialty')
      .populate('service', 'name').sort({ date: -1 });
    res.json({ success: true, count: appointments.length, appointments });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error });
  }
};

export const getDashboardStats = async (_req: Request, res: Response): Promise<void> => {
  try {
    const [total, pending, confirmed, completed, cancelled] = await Promise.all([
      Appointment.countDocuments(),
      Appointment.countDocuments({ status: 'pending' }),
      Appointment.countDocuments({ status: 'confirmed' }),
      Appointment.countDocuments({ status: 'completed' }),
      Appointment.countDocuments({ status: 'cancelled' }),
    ]);
    res.json({ success: true, stats: { total, pending, confirmed, completed, cancelled } });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error });
  }
};
