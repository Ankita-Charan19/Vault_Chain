/**
 * Safe logging utility that doesn't block if MongoDB is not available
 * This allows the app to function even without a database connection
 */

const mongoose = require('mongoose');
const Log = require('../models/Log');

/**
 * Check if MongoDB is connected and ready
 */
function isMongoConnected() {
  return mongoose.connection.readyState === 1; // 1 = connected
}

/**
 * Safely log an event without blocking
 * This function fires and forgets - it won't throw errors or block execution
 * 
 * @param {Object} logData - Log data to save
 * @param {Function} callback - Optional callback (not used, for compatibility)
 */
function safeLog(logData, callback) {
  // Check if MongoDB is connected
  if (!isMongoConnected()) {
    // Silently skip logging if MongoDB is not available
    // This allows the app to work without a database
    return Promise.resolve();
  }

  // Log asynchronously without blocking
  // Use setImmediate to ensure it doesn't block the event loop
  return new Promise((resolve) => {
    setImmediate(async () => {
      try {
        // Set a timeout to prevent hanging
        const timeoutPromise = new Promise((_, reject) => {
          setTimeout(() => reject(new Error('Logging timeout')), 2000);
        });

        await Promise.race([
          Log.create(logData),
          timeoutPromise
        ]);
        
        resolve();
      } catch (error) {
        // Silently ignore logging errors - don't break the app
        // Only log to console in development
        if (process.env.NODE_ENV === 'development') {
          console.warn('⚠️  Failed to log event (non-critical):', error.message);
        }
        resolve(); // Resolve anyway to not block
      }
    });
  });
}

/**
 * Log an event safely (fire and forget)
 * This is the main function to use for logging
 */
function logEvent(logData) {
  // Don't await - fire and forget
  safeLog(logData).catch(() => {
    // Ignore any errors
  });
}

module.exports = {
  safeLog,
  logEvent,
  isMongoConnected
};

