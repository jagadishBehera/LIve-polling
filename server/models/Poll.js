const mongoose = require('mongoose');

const optionSchema = new mongoose.Schema({
  id: String,
  text: String,
  votes: { type: Number, default: 0 }
});

const pollSchema = new mongoose.Schema({
  question: {
    type: String,
    required: true
  },
  options: [optionSchema],
  isActive: {
    type: Boolean,
    default: true
  },
  timeLimit: {
    type: Number,
    default: 60
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  createdBy: String // Teacher identifier
});

module.exports = mongoose.model('Poll', pollSchema);