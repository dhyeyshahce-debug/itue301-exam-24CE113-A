// Centralized Express error-handling middleware signature
const errorHandler = (err, req, res, next) => {
  // Fallback to 500 status code if response code is currently 200
  let statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  let message = err.message;

  // Intercept Mongoose Schema validation errors
  if (err.name === 'ValidationError') {
    statusCode = 400; // Set HTTP status code to 400 Bad Request
    // Concatenate validation failure messages into single string
    message = Object.values(err.errors).map(val => val.message).join(', ');
  }

  // Send formatted JSON error payload without exposing raw stack traces
  res.status(statusCode).json({
    success: false,
    error: message
  });
};

// Export error handler middleware
module.exports = errorHandler;