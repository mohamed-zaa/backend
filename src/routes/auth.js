
import express from 'express';
import { login, register } from '../controllers/auth.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.post('/register', register);
router.post('/login', login);

// Protected profile route
router.get('/profile', protect, (req, res) => {
    res.json(req.user);
});

export default router;
