import mongoose, { Document, Schema } from 'mongoose';

export interface IAppointment extends Document {
  pet: mongoose.Types.ObjectId;
  owner: mongoose.Types.ObjectId;
  veterinarian: mongoose.Types.ObjectId;
  service: mongoose.Types.ObjectId;
  date: Date;
  time: string;
  status: 'pending' | 'confirmed' | 'in-progress' | 'completed' | 'cancelled';
  notes?: string;
  symptoms?: string;
  diagnosis?: string;
  prescription?: string;
  followUp?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const AppointmentSchema = new Schema<IAppointment>(
  {
    pet: { type: Schema.Types.ObjectId, ref: 'Pet', required: true },
    owner: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    veterinarian: { type: Schema.Types.ObjectId, ref: 'Veterinarian', required: true },
    service: { type: Schema.Types.ObjectId, ref: 'Service', required: true },
    date: { type: Date, required: true },
    time: { type: String, required: true },
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'in-progress', 'completed', 'cancelled'],
      default: 'pending',
    },
    notes: { type: String },
    symptoms: { type: String },
    diagnosis: { type: String },
    prescription: { type: String },
    followUp: { type: Date },
  },
  { timestamps: true }
);

AppointmentSchema.index({ owner: 1, date: -1 });
AppointmentSchema.index({ veterinarian: 1, date: 1 });
AppointmentSchema.index({ status: 1 });

export default mongoose.model<IAppointment>('Appointment', AppointmentSchema);
