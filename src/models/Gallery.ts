import mongoose, { Document, Schema } from 'mongoose';

export interface IGallery extends Document {
  image: string;
  caption?: string;
  pet?: mongoose.Types.ObjectId;
  category: 'pets' | 'clinic' | 'team' | 'events';
  featured: boolean;
  order: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const GallerySchema = new Schema<IGallery>(
  {
    image: { type: String, required: true },
    caption: { type: String },
    pet: { type: Schema.Types.ObjectId, ref: 'Pet' },
    category: {
      type: String,
      enum: ['pets', 'clinic', 'team', 'events'],
      default: 'pets',
    },
    featured: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

GallerySchema.index({ featured: 1, order: 1 });
GallerySchema.index({ category: 1 });

export default mongoose.model<IGallery>('Gallery', GallerySchema);
