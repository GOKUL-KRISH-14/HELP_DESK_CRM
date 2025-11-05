const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();
const User = require('./models/User'); // your User model

mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true });

const createAdmin = async () => {
  const hashedPassword = await bcrypt.hash('admin@123', 10);

  const admin = new User({
    name: 'Admin',
    email: 'admin@helpdesk.com',
    password: hashedPassword,
    role: 'admin'
  });

  await admin.save();
  console.log('Admin user created!');
  process.exit();
};

createAdmin();
