import mongoose, { Document, Schema } from 'mongoose';

export interface IVeterinarianSchedule {
  day: string;
  startTime: string;
  endTime: string;
  available: boolean;
}

export interface IVeterinarian extends Document {
  name: string;
  specialty: string;
  bio?: string;
  avatar?: string;
  email: string;
  phone?: string;
  schedule: IVeterinarianSchedule[];
  rating: number;
  reviewCount: number;
  yearsOfExperience: number;
  licenseNumber?: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const ScheduleSchema = new Schema<IVeterinarianSchedule>({
  day: { type: String, required: true },
  startTime: { type: String, required: true },
  endTime: { type: String, required: true },
  available: { type: Boolean, default: true },
});

const VeterinarianSchema = new Schema<IVeterinarian>(
  {
    name: { type: String, required: true, trim: true },
    specialty: { type: String, required: true },
    bio: { type: String },
    avatar: { type: String },
    email: { type: String, required: true, unique: true },
    phone: { type: String },
    schedule: [ScheduleSchema],
    rating: { type: Number, default: 0, min: 0, max: 5 },
    reviewCount: { type: Number, default: 0 },
    yearsOfExperience: { type: Number, default: 0 },
    licenseNumber: { type: String },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

VeterinarianSchema.index({ specialty: 1 });
VeterinarianSchema.index({ rating: -1 });

export default mongoose.model<IVeterinarian>('Veterinarian', VeterinarianSchema);
