const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const authRoutes = require('./routes/authRoutes');

const app = express();

app.use(express.json());
app.use(cors({ origin: process.env.CLIENT_URL }));

app.get('/', (req, res) => {
  res.send('Password reset API is running great!!');
});

app.use('/api/auth', authRoutes);

const PORT = process.env.PORT || 5000;


mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB connected');
    app.listen(PORT, () => console.log('Server running on port ' + PORT));
  })
  .catch((error) => console.log('DB connection failed:', error.message));
