import mongoose from 'mongoose';

const VideoSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, default: '' },
  youtubeId: { type: String, required: true },
  duration: { type: String, default: '' },
  tags: [{ type: String }],
  published: { type: Boolean, default: true }
}, { timestamps: true });

export default mongoose.model('Video', VideoSchema);
