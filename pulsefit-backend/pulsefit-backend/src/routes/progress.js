import express from 'express';
import Progress from '../models/Progress.js';
import Video from '../models/Video.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// Get my progress
router.get('/', protect, async (req, res) => {
  const items = await Progress.find({ user: req.user._id }).populate('video', 'title youtubeId');
  res.json(items);
});

// Mark video complete / update position
router.post('/update', protect, async (req, res) => {
  const { videoId, completed, lastPositionSec } = req.body;
  const video = await Video.findById(videoId);
  if (!video) return res.status(404).json({ message: 'Video not found' });

  const item = await Progress.findOneAndUpdate(
    { user: req.user._id, video: videoId },
    { $set: { completed: !!completed, lastPositionSec: lastPositionSec || 0 } },
    { upsert: true, new: true }
  );
  res.json(item);
});

export default router;
