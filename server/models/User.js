const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  oauthProvider: {
    type: String,
    required: true,
    enum: ['instagram', 'twitter', 'microsoft'],
  },
  oauthId: {
    type: String,
    required: true,
  },
  displayName: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    default: null,
  },
  avatar: {
    type: String,
    default: null,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

userSchema.index({ oauthProvider: 1, oauthId: 1 }, { unique: true });

module.exports = mongoose.model('User', userSchema);
