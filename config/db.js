const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log(' Connected to PrescriptionsDB'))
  .catch(err => console.error(' MongoDB connection error:', err));

module.exports = mongoose;
