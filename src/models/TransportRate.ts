import mongoose, { Schema, Document, Types } from "mongoose";

export interface ITransportRate extends Document {
  materialId: Types.ObjectId;
  route: {
    from: string;
    to: string;
  };
  pricePerTon: number;
  previousPrice?: number;
  trend?: {
    type: "up" | "down" | "stable";
    percentage?: string;
  };
  currency: string;
  region: string;
  whatsappMessage: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const TransportRateSchema = new Schema<ITransportRate>(
  {
    materialId: {
      type: Schema.Types.ObjectId,
      ref: "Material",
      required: true,
    },
    route: {
      from: { type: String, required: true },
      to: { type: String, required: true },
    },
    pricePerTon: { type: Number, required: true },
    previousPrice: { type: Number },
    trend: {
      type: { type: String, enum: ["up", "down", "stable"], default: "stable" },
      percentage: { type: String },
    },
    currency: { type: String, default: "EGP" },
    region: { type: String, required: true },
    whatsappMessage: { type: String, default: "" },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

TransportRateSchema.index({ materialId: 1, isActive: 1 });

export default mongoose.models.TransportRate ||
  mongoose.model<ITransportRate>("TransportRate", TransportRateSchema);
