const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const dotenv = require('dotenv');
const mongoose = require('mongoose');

// Load environment variables
dotenv.config();

// Import routes
const didRoutes = require('./routes/didRoutes');
const credentialRoutes = require('./routes/credentialRoutes');
const ipfsRoutes = require('./routes/ipfsRoutes');
const userRoutes = require('./routes/userRoutes');

// Import error handler
const errorHandler = require('./utils/errorHandler');

const app = express();
const PORT = process.env.PORT || 8000;

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}));
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Database connection (optional - app works without it)
const connectDB = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/pixelgenesis';
    
    // Set connection timeout to prevent hanging
    const connectionOptions = {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      serverSelectionTimeoutMS: 5000, // 5 second timeout
      socketTimeoutMS: 45000,
    };

    await mongoose.connect(mongoUri, connectionOptions);
    console.log('✅ Connected to MongoDB');
  } catch (error) {
    console.warn('⚠️  MongoDB connection failed:', error.message);
    console.log('⚠️  Continuing without database - logging will be disabled');
    console.log('   To enable logging, start MongoDB or set MONGODB_URI in .env');
  }
};

// Connect to database (non-blocking)
connectDB();

// Health check endpoint
app.get('/', (req, res) => {
  res.json({
    status: 'ok',
    message: 'PixelGenesis Backend API',
    version: '1.0.0',
    timestamp: new Date().toISOString()
  });
});

// API Routes
app.use('/api/did', didRoutes);
app.use('/api/credential', credentialRoutes);
app.use('/api/ipfs', ipfsRoutes);
app.use('/api/user', userRoutes);

// Upload endpoint (legacy support)
app.use('/upload', ipfsRoutes);

// Error handling middleware
app.use(errorHandler);

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    status: 'error',
    message: 'Route not found',
    path: req.originalUrl
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📡 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`🌐 API URL: http://localhost:${PORT}`);
});

module.exports = app;

