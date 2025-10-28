const mongoose = require('mongoose');

const answerSchema = new mongoose.Schema({
  questionId: String,
  question: String,
  answer: mongoose.Schema.Types.Mixed,
});

const responseSchema = new mongoose.Schema({
  surveyId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Survey',
    required: true,
  },
  respondentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
  token: String,
  answers: [answerSchema],
  submittedAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Response', responseSchema);

