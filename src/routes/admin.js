
import express from 'express';
import { protect } from '../middleware/auth.js';
import { authorize } from '../middleware/authorize.js';

const router = express.Router();

// Admin Dashboard
router.get('/dashboard', protect, authorize('admin'), (req, res) => {
  res.status(200).json({
    success: true,
    message: `Welcome to the admin dashboard, ${req.user.name}`,
    user: {
      name: req.user.name,
      email: req.user.email,
      role: req.user.role
    }
  });
});

export default router;
