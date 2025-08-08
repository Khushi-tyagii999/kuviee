const express = require('express');
const Contact = require('../models/contact');
const router = express.Router();

// Submit contact form
router.post('/', async (req, res) => {
  const { name, email, phone, message } = req.body;

  try {
    const contact = new Contact({ name, email, phone, message });
    await contact.save();
    res.status(201).json({ message: 'Contact form submitted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get all contacts (admin only)
router.get('/', async (req, res) => {
  try {
    const contacts = await Contact.find({});
    res.json(contacts);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;