import mongoose from "mongoose";

const planSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    platform: { type: String, required: true },
    badge: { type: String, default: "" },
    priceLabel: { type: String, required: true },
    unitLabel: { type: String, required: true },
    minKeys: { type: Number, default: 50 },
    highlights: [{ type: String }],
    accent: { type: String, default: "royal" },
    order: { type: Number, default: 0 }
  },
  { timestamps: true }
);

export const Plan = mongoose.model("Plan", planSchema);
