import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import morgan from 'morgan';
import connectDB from './src/config/db.js';
import authRoutes from './src/routes/auth.js';
import videoRoutes from './src/routes/videos.js';
import progressRoutes from './src/routes/progress.js';
import { ensureDefaultAdmin } from './src/utils/ensureAdmin.js';

dotenv.config();
const app = express();

// DB
await connectDB();

// Middlewares
app.use(express.json());
app.use(cors({ origin: process.env.CORS_ORIGIN?.split(',') || '*', credentials: true }));
app.use(morgan('dev'));

// Health check
app.get('/api/health', (req, res) => res.json({ ok: true, service: 'pulsefit-backend', time: new Date().toISOString() }));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/videos', videoRoutes);
app.use('/api/progress', progressRoutes);

// Create default admin if not exists (using env ADMIN_EMAIL/PASSWORD)
await ensureDefaultAdmin();

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
