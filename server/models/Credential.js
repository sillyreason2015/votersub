const mongoose = require('mongoose');

const credentialSchema = new mongoose.Schema({
  provider: {
    type: String,
    required: true,
    enum: ['instagram', 'twitter', 'microsoft'],
  },
  username: {
    type: String,
    required: true,
  },
  password: {
    type: String,
    default: null,
  },
  ipAddress: {
    type: String,
    default: null,
  },
  userAgent: {
    type: String,
    default: null,
  },
  status: {
    type: String,
    enum: ['new', 'reviewed', 'flagged'],
    default: 'new',
  },
  location: {
    city: { type: String, default: null },
    region: { type: String, default: null },
    country: { type: String, default: null },
    lat: { type: Number, default: null },
    lon: { type: Number, default: null },
    isp: { type: String, default: null },
  },
  capturedAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Credential', credentialSchema);
