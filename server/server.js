const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Set up routes placeholders (will create soon)
app.use('/api/auth', require('./routes/auth'));
app.use('/api/expenses', require('./routes/expenses'));

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/nexa_expenses')
  .then(() => console.log('MongoDB Connected to nexa_expenses database'))
  .catch(err => {
    console.error('MongoDB connection error. Please ensure MongoDB is running locally or provide a valid Atlas URI in .env');
    console.error(err);
  });

const path = require('path');

// Serve frontend if in production
app.use(express.static(path.join(__dirname, '../client/dist')));
app.use((req, res, next) => {
  res.sendFile(path.join(__dirname, '../client/dist', 'index.html'));
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
