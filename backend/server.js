const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const mongoose = require('mongoose');
require('dotenv').config();

const contactRoutes = require('./routes/contact');

const app = express();
const PORT = process.env.PORT || 5000;

// Security Middlewares
app.use(helmet());
app.use(cors({
  origin: '*', // In production, replace with specific allowed origins or leave open for cross-platform app
  methods: ['GET', 'POST'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Body Parsers
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rate Limiting: Limit requests from same IP to prevent spamming
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per window
  message: {
    success: false,
    message: 'Too many requests from this IP, please try again after 15 minutes.'
  },
  standardHeaders: true,
  legacyHeaders: false,
});

const contactLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 5, // Limit contact submissions to 5 per minute per IP
  message: {
    success: false,
    message: 'Too many contact submissions. Please wait a minute and try again.'
  },
  standardHeaders: true,
  legacyHeaders: false,
});

// Apply rate limits
app.use('/api/', apiLimiter);
app.use('/api/contact', contactLimiter);

// Database Connection
const mongoURI = process.env.MONGODB_URI;
if (mongoURI) {
  console.log('Attempting connection to MongoDB...');
  mongoose.connect(mongoURI)
    .then(() => console.log('Successfully connected to MongoDB.'))
    .catch((err) => {
      console.error('Initial MongoDB connection error:', err.message);
      console.warn('Backend server running without active MongoDB logging capabilities.');
    });
} else {
  console.warn('MONGODB_URI is not defined. Database features are currently bypassed.');
}

// Router Registration
app.use('/api', contactRoutes);

// Root route fallback
app.get('/', (req, res) => {
  res.send('Ayush Kumar Singh Portfolio API is running. Check health at /api/health');
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server is currently listening on port ${PORT}`);
});
