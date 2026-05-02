const Log = require('../../logging_middleware/logger'); // ✅ FIXED

/**
 * Global Error Handler Middleware
 * Catches all unhandled errors and logs them to the central evaluation logging service.
 */
async function globalErrorHandler(err, req, res, next) {
  const status = err.status || 500;
  const message = err.message || 'Internal Server Error';

  try {
    // Log error safely
    await Log(
      "backend",
      "fatal",
      "handler",
      `Global Error: [${status}] ${message} - ${err.stack}`
    );
  } catch (logError) {
    // IMPORTANT: never crash app due to logging
    console.log("Logging failed in error middleware");
  }

  res.status(status).json({
    success: false,
    error: {
      message,
      ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
    },
  });
}

module.exports = globalErrorHandler;