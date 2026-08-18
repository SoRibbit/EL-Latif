import mongoose, { Schema, Document } from "mongoose";

export interface IMaterial extends Document {
  name: string;
  icon: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const MaterialSchema = new Schema<IMaterial>(
  {
    name: { type: String, required: true, unique: true },
    icon: { type: String, required: true },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.models.Material ||
  mongoose.model<IMaterial>("Material", MaterialSchema);
