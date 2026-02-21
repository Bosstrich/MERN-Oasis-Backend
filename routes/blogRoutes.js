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
  addComment
} = require('../controllers/blogController');
const { requireAuth, requireAdmin } = require('../middleware/auth');

// Public routes
router.get('/', getAllBlogs);
router.get('/category/:category', getBlogsByCategory);
router.put('/:id/views', incrementViews);
router.get('/:id', getBlogById);

// Admin routes (protected with requireAdmin middleware)
router.post('/', requireAuth, requireAdmin, createBlog);
router.put('/:id',requireAuth,  requireAdmin, updateBlog);
router.delete('/:id' , requireAuth,  requireAdmin, deleteBlog);
router.post("/:id/comments", requireAuth, addComment);

module.exports = router;
