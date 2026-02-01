const mongoose = require('mongoose');

const blogSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      required: true,
      enum: ['Memoir', 'Wisdom', 'Prophetic', 'Islam', 'Testimonials'],
    },
    image: {
      type: String,
      default: null,
    },
    author: {
      type: String,
      default: 'Admin',
    },
    content: {
      type: String,
      default: '',
    },
    views: {
      type: Number,
      default: 0,
    },
    featured: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Blog', blogSchema);
