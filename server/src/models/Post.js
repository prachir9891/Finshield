import mongoose from "mongoose";

const postSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true },
    tag: { type: String, required: true },
    title: { type: String, required: true },
    summary: { type: String, required: true },
    readTime: { type: String, default: "3 min read" },
    image: { type: String, default: "" },
    steps: [
      {
        label: { type: String },
        detail: { type: String }
      }
    ],
    points: [{ type: String }]
  },
  { timestamps: true }
);

export const Post = mongoose.model("Post", postSchema);
