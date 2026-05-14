import mongoose, { Document, Schema } from 'mongoose';

export interface IReview extends Document {
  author: mongoose.Types.ObjectId;
  veterinarian?: mongoose.Types.ObjectId;
  rating: number;
  text: string;
  petName?: string;
  approved: boolean;
  featured: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const ReviewSchema = new Schema<IReview>(
  {
    author: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    veterinarian: { type: Schema.Types.ObjectId, ref: 'Veterinarian' },
    rating: { type: Number, required: true, min: 1, max: 5 },
    text: { type: String, required: true, trim: true },
    petName: { type: String },
    approved: { type: Boolean, default: false },
    featured: { type: Boolean, default: false },
  },
  { timestamps: true }
);

ReviewSchema.index({ approved: 1, createdAt: -1 });
ReviewSchema.index({ veterinarian: 1 });

export default mongoose.model<IReview>('Review', ReviewSchema);
