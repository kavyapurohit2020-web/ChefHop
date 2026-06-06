require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');

const app = express();

// Middleware
app.use(express.json());
app.use(express.static('public')); // <-- THIS IS THE MISSING LINE

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB Engine Successfully Sync’d'))
  .catch(err => console.error('Database connection error:', err));

// Connect our routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/bookings', require('./routes/bookingRoutes'));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Active server execution processing on port ${PORT}`));