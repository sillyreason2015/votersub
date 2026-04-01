const mongoose = require('mongoose');
const log = require('../utils/logger');

let isConnected = false;
let connectPromise = null;

const connectDB = async () => {
  if (isConnected && mongoose.connection.readyState === 1) {
    return true;
  }

  if (connectPromise) {
    return connectPromise;
  }

  try {
    if (!process.env.MONGO_URI) {
      log.error('[DB] MONGO_URI is not set');
      return false;
    }

    connectPromise = mongoose.connect(process.env.MONGO_URI)
      .then(() => {
        isConnected = true;
        log.info('[DB] MongoDB connected');
        return true;
      })
      .catch((err) => {
        isConnected = false;
        log.error('[DB] Connection failed:', err.message);
        return false;
      })
      .finally(() => {
        connectPromise = null;
      });

    return connectPromise;
  } catch (err) {
    isConnected = false;
    log.error('[DB] Connection failed:', err.message);
    // Do NOT call process.exit() — it crashes Vercel serverless functions.
    // Mongoose will retry on the next request.
    connectPromise = null;
    return false;
  }
};

module.exports = connectDB;
