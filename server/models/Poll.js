const mongoose = require('mongoose');

const pollOptionSchema = new mongoose.Schema(
  {
    label: { type: String, required: true },
    image: { type: String, default: null },
    subtitle: { type: String, default: null },
    voteCount: { type: Number, default: 0 },
  },
  { _id: true }
);

const pollSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  description: {
    type: String,
    default: '',
  },
  options: [pollOptionSchema],
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null,
  },
  isActive: {
    type: Boolean,
    default: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Poll', pollSchema);
