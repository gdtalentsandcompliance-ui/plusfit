import User from '../models/User.js';
import dotenv from 'dotenv';
dotenv.config();

export const ensureDefaultAdmin = async () => {
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;
  if (!email || !password) return;

  let admin = await User.findOne({ email });
  if (!admin) {
    admin = await User.create({ name: 'Admin', email, password, role: 'admin' });
    console.log('👑 Default admin created:', email);
  } else if (admin.role !== 'admin') {
    admin.role = 'admin';
    await admin.save();
    console.log('👑 Existing user promoted to admin:', email);
  }
};
