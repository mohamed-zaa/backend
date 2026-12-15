
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import authRoutes from './routes/auth.js';
import dotenv from 'dotenv';
import morgan from 'morgan';
import { logger } from './middleware/logger.js';
import { errorHandler } from './middleware/errorHandler.js';

import userRoutes from './routes/users.js';
import postRoutes from './routes/posts.js';
import bookRoutes from './routes/books.js';
import adminRoutes from './routes/admin.js';
import { notFound } from './middleware/notfound.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));
app.use(logger);

// Routes
app.get('/', (req, res) => {
  res.send('Hello Express');
});

app.use('/users', userRoutes);
app.use('/posts', postRoutes);
app.use('/books', bookRoutes);
app.use('/auth', authRoutes);
app.use('/admin', adminRoutes);

// Last route
app.use(notFound);
app.use(errorHandler);

// MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB connected'))
  .catch((err) => console.log('❌ Connection error:', err));

// Server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
