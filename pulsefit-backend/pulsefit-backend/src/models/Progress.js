import mongoose from 'mongoose';

const ProgressSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  video: { type: mongoose.Schema.Types.ObjectId, ref: 'Video', required: true, index: true },
  completed: { type: Boolean, default: false },
  lastPositionSec: { type: Number, default: 0 }
}, { timestamps: true });

ProgressSchema.index({ user: 1, video: 1 }, { unique: true });

export default mongoose.model('Progress', ProgressSchema);
