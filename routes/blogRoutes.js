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
const { requireAdmin } = require('../middleware/auth');

// Public routes
router.get('/', getAllBlogs);
router.get('/category/:category', getBlogsByCategory);
router.put('/:id/views', incrementViews);
router.get('/:id', getBlogById);

// Admin routes (protected with requireAdmin middleware)
router.post('/', requireAdmin, createBlog);
router.put('/:id', requireAdmin, updateBlog);
router.delete('/:id', requireAdmin, deleteBlog);

module.exports = router;
