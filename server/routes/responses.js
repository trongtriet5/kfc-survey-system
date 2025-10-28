const express = require('express');
const router = express.Router();
const Response = require('../models/Response');
const Survey = require('../models/Survey');
const User = require('../models/User');
const { auth, isAdmin } = require('../middleware/auth');

// Get all responses
router.get('/', auth, isAdmin, async (req, res) => {
  try {
    const { surveyId } = req.query;
    const query = surveyId ? { surveyId } : {};
    
    const responses = await Response.find(query)
      .populate('surveyId', 'title')
      .populate('respondentId', 'name email')
      .sort({ submittedAt: -1 });
    
    res.json(responses);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Get single response
router.get('/:id', auth, isAdmin, async (req, res) => {
  try {
    const response = await Response.findById(req.params.id)
      .populate('surveyId')
      .populate('respondentId', 'name email');
    
    if (!response) {
      return res.status(404).json({ error: 'Response not found' });
    }
    
    res.json(response);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Submit response (public endpoint with token)
router.post('/submit', async (req, res) => {
  try {
    const { token, surveyId, answers } = req.body;

    if (!token || !surveyId || !answers) {
      return res.status(400).json({ error: 'Token, surveyId, and answers are required' });
    }

    // Find user with this token
    const user = await User.findOne({
      'surveyTokens.token': token,
      'surveyTokens.used': false,
    });

    if (!user) {
      return res.status(401).json({ error: 'Invalid or used token' });
    }

    // Mark token as used
    const tokenObj = user.surveyTokens.find(t => t.token === token && !t.used);
    if (!tokenObj) {
      return res.status(401).json({ error: 'Token not found' });
    }

    tokenObj.used = true;
    await user.save();

    // Create response
    const response = new Response({
      surveyId,
      respondentId: user._id,
      token,
      answers,
    });

    await response.save();

    // Add response to survey
    const survey = await Survey.findById(surveyId);
    survey.responses.push(response._id);
    await survey.save();

    res.status(201).json({ message: 'Response submitted successfully' });
  } catch (error) {
    console.error('Submit response error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get response by token
router.get('/token/:token', async (req, res) => {
  try {
    const response = await Response.findOne({ token: req.params.token })
      .populate('surveyId')
      .populate('respondentId', 'name email');
    
    if (!response) {
      return res.status(404).json({ error: 'Response not found' });
    }
    
    res.json(response);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;

