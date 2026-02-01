const express = require('express');
const router = express.Router();
const {
  getAllBlogs,
  getBlogsByCategory,
  getBlogById,
  createBlog,
  updateBlog,
  deleteBlog,
  incrementViews,
} = require('../controllers/blogController');

// Public routes
router.get('/', getAllBlogs);
router.get('/category/:category', getBlogsByCategory);
router.put('/:id/views', incrementViews);
router.get('/:id', getBlogById);

// Admin routes (can add authentication middleware later)
router.post('/', createBlog);
router.put('/:id', updateBlog);
router.delete('/:id', deleteBlog);

module.exports = router;
