import express from 'express';
import Video from '../models/Video.js';
import { protect, adminOnly } from '../middleware/auth.js';
import { body, validationResult } from 'express-validator';

const router = express.Router();

// Public: list published videos
router.get('/', async (req, res) => {
  const videos = await Video.find({ published: true }).sort({ createdAt: -1 });
  res.json(videos);
});

// Admin: list all
router.get('/all', protect, adminOnly, async (req, res) => {
  const videos = await Video.find().sort({ createdAt: -1 });
  res.json(videos);
});

// Admin: create
router.post('/',
  protect, adminOnly,
  body('title').notEmpty(),
  body('youtubeId').notEmpty(),
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    const video = await Video.create(req.body);
    res.status(201).json(video);
  }
);

// Admin: update
router.put('/:id', protect, adminOnly, async (req, res) => {
  const video = await Video.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!video) return res.status(404).json({ message: 'Video not found' });
  res.json(video);
});

// Admin: delete
router.delete('/:id', protect, adminOnly, async (req, res) => {
  const video = await Video.findByIdAndDelete(req.params.id);
  if (!video) return res.status(404).json({ message: 'Video not found' });
  res.json({ success: true });
});

export default router;
