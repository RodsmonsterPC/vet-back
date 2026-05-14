import mongoose, { Document, Schema } from 'mongoose';

export interface IVaccine {
  name: string;
  date: Date;
  nextDue?: Date;
  notes?: string;
}

export interface IMedicalRecord {
  date: Date;
  diagnosis: string;
  treatment: string;
  vet: string;
  notes?: string;
}

export interface IPet extends Document {
  name: string;
  species: 'dog' | 'cat' | 'bird' | 'rabbit' | 'other';
  breed?: string;
  age: number;
  weight: number;
  gender: 'male' | 'female';
  color?: string;
  microchip?: string;
  medicalHistory: IMedicalRecord[];
  vaccines: IVaccine[];
  images: string[];
  owner: mongoose.Types.ObjectId;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const VaccineSchema = new Schema<IVaccine>({
  name: { type: String, required: true },
  date: { type: Date, required: true },
  nextDue: { type: Date },
  notes: { type: String },
});

const MedicalRecordSchema = new Schema<IMedicalRecord>({
  date: { type: Date, required: true, default: Date.now },
  diagnosis: { type: String, required: true },
  treatment: { type: String, required: true },
  vet: { type: String, required: true },
  notes: { type: String },
});

const PetSchema = new Schema<IPet>(
  {
    name: { type: String, required: true, trim: true },
    species: { type: String, enum: ['dog', 'cat', 'bird', 'rabbit', 'other'], required: true },
    breed: { type: String, trim: true },
    age: { type: Number, required: true, min: 0 },
    weight: { type: Number, required: true, min: 0 },
    gender: { type: String, enum: ['male', 'female'], required: true },
    color: { type: String },
    microchip: { type: String },
    medicalHistory: [MedicalRecordSchema],
    vaccines: [VaccineSchema],
    images: [{ type: String }],
    owner: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

PetSchema.index({ owner: 1 });
PetSchema.index({ species: 1 });

export default mongoose.model<IPet>('Pet', PetSchema);
