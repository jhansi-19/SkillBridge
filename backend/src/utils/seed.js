require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/User');
const connectDB = require('../config/db');

const seed = async () => {
  await connectDB();

  const adminExists = await User.findOne({ email: 'admin@skillbridge.com' });
  if (!adminExists) {
    await User.create({
      name: 'Admin',
      username: 'admin',
      email: 'admin@skillbridge.com',
      password: 'admin123456',
      role: 'admin',
      isVerified: true,
    });
    console.log('Admin created: admin@skillbridge.com / admin123456');
  }

  process.exit(0);
};

seed().catch((e) => {
  console.error(e);
  process.exit(1);
});
