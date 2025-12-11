const express = require('express');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection (supports local MongoDB or in-memory fallback)
async function connectDB() {
  const mongoUri = process.env.MONGODB_URI;
  if (mongoUri) {
    try {
      await mongoose.connect(mongoUri, { useNewUrlParser: true, useUnifiedTopology: true });
      console.log('MongoDB connected (external)');
      return true;
    } catch (err) {
      console.error('MongoDB connection error (external):', err);
    }
  }

  // Fallback to in-memory MongoDB
  try {
    const mongod = await MongoMemoryServer.create();
    const uri = mongod.getUri();
    await mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true });
    console.log('MongoDB connected (in-memory)');
    return true;
  } catch (err) {
    console.error('MongoDB in-memory startup error:', err);
    return false;
  }
}

// Start server only after DB connection succeeds
connectDB().then((ok) => {
  if (!ok) {
    console.error('Failed to connect to any MongoDB instance. Exiting.');
    process.exit(1);
  }

  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}).catch(err => {
  console.error('connectDB error:', err);
  process.exit(1);
});

// Routes
app.use('/api/books', require('./routes/books'));
app.use('/api/members', require('./routes/members'));
app.use('/api/borrowing', require('./routes/borrowing'));

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'Server is running' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Internal Server Error', error: err.message });
});

// NOTE: server is started after DB connection above
