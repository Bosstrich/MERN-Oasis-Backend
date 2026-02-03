const express = require('express');
const router = express.Router();
const { googleAuth, getMe, logout } = require('../controllers/authController');
const { requireAuth } = require('../middleware/auth');

// Public routes
router.post('/google', googleAuth);

// Protected routes
router.get('/me', requireAuth, getMe);
router.post('/logout', logout);

router.post("/dev-login", (req, res) => {
  const jwt = require("jsonwebtoken");

  const user = {
    userId: "dev-user-id",
    email: process.env.ADMIN_EMAIL,
    name: "Dev Admin",
    role: "admin",
  };

  const token = jwt.sign(user, process.env.JWT_SECRET, { expiresIn: "7d" });

  res.cookie("token", token, {
    httpOnly: true,
    secure: false,
    sameSite: "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  res.json({ message: "Dev login successful", user });
});


module.exports = router;
