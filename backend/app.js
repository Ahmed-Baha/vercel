const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log("DB connected"))
  .catch(console.error);

// Example route
app.get('/api/first', (req, res) => {
  res.json({ message: 'Working fine!' });
});

module.exports = app;
