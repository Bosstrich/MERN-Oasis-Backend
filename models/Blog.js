const mongoose = require("mongoose");

const commentSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    userName: { type: String, default: "" },
    userPicture: { type: String, default: "" },
    text: { type: String, required: true },
    createdAt: { type: Date, default: Date.now },
  },
  { _id: false } // optional: keeps comments cleaner (no comment _id)
);

const blogSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    category: {
      type: String,
      required: true,
      enum: ["Memoir", "Wisdom", "Prophetic", "Islam", "Testimonials"],
    },
    image: { type: String, default: null },
    author: { type: String, default: "Admin" },
    content: { type: String, default: "" },
    views: { type: Number, default: 0 },
    featured: { type: Boolean, default: false },

    comments: {
      type: [commentSchema],
      default: [],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Blog", blogSchema);