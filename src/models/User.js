const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  codeforcesUsername: {
    type: String,
    required: true,
    unique: true,
    trim: true,
  },
  leetcodeUsername: {
    type: String,
    required: true,
    unique: true,
    trim: true,
  },
  password: {
    type: String,
    required: true,
  },
  codeforcesData: {
    rating: { type: Number, default: 0 },
    maxRating: { type: Number, default: 0 },
    rank: { type: String, default: 'unrated' },
  },
  leetcodeData: {
    easy: { type: Number, default: 0 },
    medium: { type: Number, default: 0 },
    hard: { type: Number, default: 0 },
  },
  lastUpdated: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('User', userSchema);
