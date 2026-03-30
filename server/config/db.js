const mongoose = require('mongoose');
const log = require('../utils/logger');

const connectDB = async () => {
  try {
    if (!process.env.MONGO_URI) {
      log.error('[DB] MONGO_URI is not set');
      return;
    }
    await mongoose.connect(process.env.MONGO_URI);
    log.info('[DB] MongoDB connected');
  } catch (err) {
    log.error('[DB] Connection failed:', err.message);
    // Do NOT call process.exit() — it crashes Vercel serverless functions.
    // Mongoose will retry on the next request.
  }
};

module.exports = connectDB;
