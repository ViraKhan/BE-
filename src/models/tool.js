import mongoose, { Schema } from "mongoose";
import { CATEGORY_IDS } from "../constants/categories.js";

const toolSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, default: "" },
    category: { type: String, enum: CATEGORY_IDS, required: true },
    price: { type: Number, required: true },
    owner: { type: Schema.Types.ObjectId, ref: "User", required: true }

  },
  {
     timestamps: true,
  }
);

toolSchema.index({ title: "text", description: "text" });

export const Tool = mongoose.model("Tool", toolSchema);

