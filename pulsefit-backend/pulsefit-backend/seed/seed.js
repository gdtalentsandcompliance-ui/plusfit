import dotenv from 'dotenv';
import connectDB from '../src/config/db.js';
import Video from '../src/models/Video.js';

dotenv.config();
await connectDB();

const videos = [
  { title: '10-Minute Full Body Homework', description: 'Quick full body practice you can do daily.', youtubeId: 'ZMO_XC9w7Lw', duration: '10:00', tags: ['full-body','beginner'] },
  { title: 'Yoga Homework Flow', description: 'Relaxing yoga sequence for flexibility.', youtubeId: 'VaoV1PrYft4', duration: '15:45', tags: ['yoga'] },
  { title: 'HIIT Homework Drill', description: 'Short high-intensity session.', youtubeId: 'ml6cT4AZdqI', duration: '8:30', tags: ['hiit'] },
  { title: '15-Minute Beginner’s At-Home Cardio', description: 'Boost endurance and burn calories.', youtubeId: 'VHyGqsPOUHs', duration: '15:00', tags: ['cardio'] },
  { title: '30 Min ABSolute ABS & Core', description: 'Strengthen and tone your core.', youtubeId: 'eAi7EAE6-cU', duration: '30:00', tags: ['abs','core'] },
  { title: '10 Min Abs Workout', description: 'Target your abdominal muscles.', youtubeId: 'g_tea8ZNk5A', duration: '10:00', tags: ['abs'] },
  { title: '20 Min ABS Workout (No Equipment, No Repeat)', description: 'Challenging ab workout.', youtubeId: '3oeimlA6s68', duration: '20:00', tags: ['abs'] },
  { title: '10 Min Evening Yoga Stretch', description: 'Wind down with calming yoga.', youtubeId: '8TuRYV71Rgo', duration: '10:00', tags: ['yoga','stretch'] }
];

await Video.deleteMany({});
await Video.insertMany(videos);
console.log('🌱 Seeded videos:', videos.length);
process.exit(0);
