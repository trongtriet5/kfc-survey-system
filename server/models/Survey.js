const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
  type: {
    type: String,
    enum: ['text', 'textarea', 'radio', 'checkbox', 'select', 'rating'],
    required: true,
  },
  question: {
    type: String,
    required: true,
  },
  options: [String],
  required: {
    type: Boolean,
    default: false,
  },
});

const surveySchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: String,
  questions: [questionSchema],
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  status: {
    type: String,
    enum: ['draft', 'active', 'closed'],
    default: 'draft',
  },
  startDate: Date,
  endDate: Date,
  responses: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Response',
  }],
}, {
  timestamps: true,
});

module.exports = mongoose.model('Survey', surveySchema);

