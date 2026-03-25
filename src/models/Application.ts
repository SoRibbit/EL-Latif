import mongoose, { Schema, Document } from "mongoose";

export interface IApplication extends Document {
  fullName: string;
  phone: string;
  licenseGrade: string;
  address: {
    governorate: string;
    city: string;
    area: string;
  };
  truckData: Record<string, string>;
  status: "pending" | "reviewed" | "accepted" | "rejected";
  notes: string;
  createdAt: Date;
  updatedAt: Date;
}

const ApplicationSchema = new Schema<IApplication>(
  {
    fullName: { type: String, required: true },
    phone: { type: String, required: true },
    licenseGrade: {
      type: String,
      required: true,
      enum: ["first", "second", "third", "private"],
    },
    address: {
      governorate: { type: String, required: true },
      city: { type: String, required: true },
      area: { type: String, default: "" },
    },
    truckData: { type: Schema.Types.Mixed, default: {} },
    status: {
      type: String,
      enum: ["pending", "reviewed", "accepted", "rejected"],
      default: "pending",
    },
    notes: { type: String, default: "" },
  },
  { timestamps: true }
);

export default mongoose.models.Application ||
  mongoose.model<IApplication>("Application", ApplicationSchema);
