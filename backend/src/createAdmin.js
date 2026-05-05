// Run once: node src/createAdmin.js
require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

mongoose.connect(process.env.MONGODB_URI).then(async () => {
  const User = require('./api/models/User')(mongoose);
  const exists = await User.findOne({ username: 'admin' });
  if (exists) {
    console.log('Admin already exists');
  } else {
    await User.create({ username: 'admin', password: 'admin123', role: 'admin' });
    console.log('Admin created — username: admin / password: admin123');
  }
  process.exit(0);
}).catch(err => { console.error(err); process.exit(1); });
