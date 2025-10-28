const express = require('express');
const router = express.Router();
const Survey = require('../models/Survey');
const { auth, isAdmin } = require('../middleware/auth');

// Get all surveys
router.get('/', auth, async (req, res) => {
  try {
    const surveys = await Survey.find()
      .populate('createdBy', 'name email')
      .sort({ createdAt: -1 });
    res.json(surveys);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Get single survey
router.get('/:id', auth, async (req, res) => {
  try {
    const survey = await Survey.findById(req.params.id)
      .populate('createdBy', 'name email');
    
    if (!survey) {
      return res.status(404).json({ error: 'Survey not found' });
    }
    
    res.json(survey);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Create survey
router.post('/', auth, isAdmin, async (req, res) => {
  try {
    const { title, description, questions } = req.body;

    if (!title || !questions || !Array.isArray(questions)) {
      return res.status(400).json({ error: 'Title and questions are required' });
    }

    const survey = new Survey({
      title,
      description,
      questions,
      createdBy: req.user.userId,
    });

    await survey.save();
    res.status(201).json(survey);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Update survey
router.put('/:id', auth, isAdmin, async (req, res) => {
  try {
    const { title, description, questions, status } = req.body;

    const survey = await Survey.findByIdAndUpdate(
      req.params.id,
      { title, description, questions, status },
      { new: true, runValidators: true }
    );

    if (!survey) {
      return res.status(404).json({ error: 'Survey not found' });
    }

    res.json(survey);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Delete survey
router.delete('/:id', auth, isAdmin, async (req, res) => {
  try {
    const survey = await Survey.findByIdAndDelete(req.params.id);
    if (!survey) {
      return res.status(404).json({ error: 'Survey not found' });
    }
    res.json({ message: 'Survey deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;

