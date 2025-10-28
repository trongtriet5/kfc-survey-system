const express = require('express');
const router = express.Router();
const EmailTemplate = require('../models/EmailTemplate');
const { auth, isAdmin } = require('../middleware/auth');

// Get all templates
router.get('/', auth, isAdmin, async (req, res) => {
  try {
    const templates = await EmailTemplate.find().sort({ createdAt: -1 });
    res.json(templates);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Get single template
router.get('/:id', auth, isAdmin, async (req, res) => {
  try {
    const template = await EmailTemplate.findById(req.params.id);
    if (!template) {
      return res.status(404).json({ error: 'Template not found' });
    }
    res.json(template);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Create template
router.post('/', auth, isAdmin, async (req, res) => {
  try {
    const { name, subject, body, variables } = req.body;

    if (!name || !subject || !body) {
      return res.status(400).json({ error: 'Name, subject, and body are required' });
    }

    const template = new EmailTemplate({
      name,
      subject,
      body,
      variables: variables || [],
      createdBy: req.user.userId,
    });

    await template.save();
    res.status(201).json(template);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Update template
router.put('/:id', auth, isAdmin, async (req, res) => {
  try {
    const { name, subject, body, variables, active } = req.body;

    const template = await EmailTemplate.findByIdAndUpdate(
      req.params.id,
      { name, subject, body, variables, active },
      { new: true, runValidators: true }
    );

    if (!template) {
      return res.status(404).json({ error: 'Template not found' });
    }

    res.json(template);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Delete template
router.delete('/:id', auth, isAdmin, async (req, res) => {
  try {
    const template = await EmailTemplate.findByIdAndDelete(req.params.id);
    if (!template) {
      return res.status(404).json({ error: 'Template not found' });
    }
    res.json({ message: 'Template deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;

