const express = require('express');
const router = express.Router();
const contactController = require('../controllers/contactController');
const mongoose = require('mongoose');

// Route for submitting the contact form
router.post('/contact', contactController.submitContactForm);

// Route for health check
router.get('/health', (req, res) => {
  const dbStatus = mongoose.connection.readyState === 1 ? 'connected' : 'disconnected';
  res.status(200).json({
    status: 'UP',
    database: dbStatus,
    timestamp: new Date()
  });
});

module.exports = router;
