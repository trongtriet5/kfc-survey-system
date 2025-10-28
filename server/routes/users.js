const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Survey = require('../models/Survey');
const { auth, isAdmin } = require('../middleware/auth');
const crypto = require('crypto');
const { sendSurveyEmail } = require('../utils/email');

// Get all users
router.get('/', auth, isAdmin, async (req, res) => {
  try {
    const users = await User.find().select('-password -surveyTokens');
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Get single user
router.get('/:id', auth, isAdmin, async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Create user
router.post('/', auth, isAdmin, async (req, res) => {
  try {
    const { email, name } = req.body;

    if (!email || !name) {
      return res.status(400).json({ error: 'Email and name are required' });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: 'User already exists' });
    }

    const user = new User({
      email,
      name,
      role: 'respondent',
    });

    await user.save();
    res.status(201).json(user);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Update user
router.put('/:id', auth, isAdmin, async (req, res) => {
  try {
    const { name, email } = req.body;
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { name, email },
      { new: true, runValidators: true }
    ).select('-password');

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json(user);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Delete user
router.delete('/:id', auth, isAdmin, async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json({ message: 'User deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Send survey to user
router.post('/:userId/send-survey', auth, isAdmin, async (req, res) => {
  try {
    const { surveyId, templateId } = req.body;
    const user = await User.findById(req.params.userId);

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    // Generate unique token for this survey
    const token = crypto.randomBytes(32).toString('hex');
    
    // Store token in user's surveyTokens array
    user.surveyTokens.push({
      token,
      surveyId,
    });
    await user.save();

    // Send email with token
    await sendSurveyEmail(user.email, user.name, token, templateId);

    res.json({ 
      message: 'Survey email sent successfully',
      token,
    });
  } catch (error) {
    console.error('Send survey error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get survey by token (public endpoint)
router.get('/survey-by-token/:token', async (req, res) => {
  try {
    const { token } = req.params;
    const user = await User.findOne({
      'surveyTokens.token': token,
    });

    if (!user) {
      return res.status(404).json({ error: 'Invalid token' });
    }

    const tokenObj = user.surveyTokens.find(t => t.token === token);
    if (!tokenObj) {
      return res.status(404).json({ error: 'Token not found' });
    }

    if (tokenObj.used) {
      return res.status(400).json({ error: 'Token already used' });
    }

    // Fetch survey details
    const survey = await Survey.findById(tokenObj.surveyId);

    if (!survey) {
      return res.status(404).json({ error: 'Survey not found' });
    }

    res.json({ 
      survey, 
      token: tokenObj.token,
      canSubmit: !tokenObj.used,
    });
  } catch (error) {
    console.error('Get survey by token error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;

