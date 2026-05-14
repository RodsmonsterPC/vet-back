import mongoose, { Document, Schema } from 'mongoose';

export interface IService extends Document {
  name: string;
  description: string;
  price: number;
  duration: number; // in minutes
  category: 'consultation' | 'surgery' | 'vaccination' | 'grooming' | 'dental' | 'emergency' | 'other';
  icon?: string;
  image?: string;
  isActive: boolean;
  featured: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const ServiceSchema = new Schema<IService>(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    price: { type: Number, required: true, min: 0 },
    duration: { type: Number, required: true, default: 30 },
    category: {
      type: String,
      enum: ['consultation', 'surgery', 'vaccination', 'grooming', 'dental', 'emergency', 'other'],
      required: true,
    },
    icon: { type: String },
    image: { type: String },
    isActive: { type: Boolean, default: true },
    featured: { type: Boolean, default: false },
  },
  { timestamps: true }
);

ServiceSchema.index({ category: 1 });
ServiceSchema.index({ featured: 1 });

export default mongoose.model<IService>('Service', ServiceSchema);
